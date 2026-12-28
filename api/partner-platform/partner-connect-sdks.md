<!-- Synced from https://crossly.net/docs/partner-connect-sdks.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Connect SDKs

> Read this page on crossly.net: **[crossly.net/docs/partner-connect-sdks](https://crossly.net/docs/partner-connect-sdks)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

The Connect SDKs open a [connect session](https://crossly.net/docs/partner-connect-sessions) in your app. They draw **only the WebView**: every header, button, message and loading state is yours, and there is no Crossly branding or copy in them. All four implement the same contract: the same ConnectSession JSON, the same calls, the same results.

| Platform | Package | Needs |
| --- | --- | --- |
| React Native (Expo) | `@crossly/connect-react-native` | Expo SDK 52+, a development or production build (not Expo Go) |
| iOS | Swift Package `CrosslyConnect` | iOS 17+ to connect (the package links on iOS 15+), Xcode 15 |
| Android | `net.crossly.connect:connect` (+ `connect-compose`) | minSdk 24, a WebView with proxy override |
| Flutter | `crossly_connect` | Flutter 3.10+, iOS 17+ / Android minSdk 21 to connect |

## What every SDK does

1. Checks the device can proxy. If not, it reports **blocked** and opens nothing.
2. Routes the marketplace's hosts (only those) through the session's relay, the seller's own IP-pinned proxy.
3. Opens the login page, detects sign-in, reads the session cookies (HttpOnly included) and uploads them with the session's `uploadToken`.
4. Renews the relay route while the login is open, and tears everything down when it ends.
5. Opens OAuth marketplaces in an auth session or the system browser instead.

There is no fallback to a direct connection and no option to enable one. Before showing a "Connect" button, ask `canProxy()` and offer your [white-label extension](https://crossly.net/docs/partner-extension) when it says no.

The results are the same everywhere: **connected** (handed over; wait for `connection.active`), **blocked** (with a reason such as `ios_too_old`, `android_no_proxy_override`, `relay_unavailable`, `proxy_apply_failed`) and **oauth** (an OAuth page was opened; poll the session).

## React Native

```sh
npx expo install @crossly/connect-react-native react-native-webview @preeternal/react-native-cookie-manager
```

Add `"plugins": ["@crossly/connect-react-native"]` to your Expo config and rebuild.

```tsx
import { CrosslyConnect, canProxy } from '@crossly/connect-react-native';

<CrosslyConnect
  session={session}
  onResult={(r) => {
    if (r.type === 'connected') showToast('Connected');
    if (r.type === 'blocked') offerDesktop(r.reason);
  }}
  renderControls={({ confirmLoggedIn, uploading }) => <MyFooter onDone={confirmLoggedIn} busy={uploading} />}
/>;
```

## iOS (Swift Package)

Add the `CrosslyConnect` package in Xcode (**File → Add Package Dependencies…**) from `https://github.com/crossly-dev/crossly-connect-ios`, version 0.1.0 or later.

```swift
import CrosslyConnect

let session = try JSONDecoder().decode(ConnectSession.self, from: data)
guard session.oauth != nil || CrosslyConnect.canProxy().ok else { return showConnectFromComputer() }
let vc = CrosslyConnectViewController(session: session, delegate: self, configuration: .init())
present(UINavigationController(rootViewController: vc), animated: true)
```

Results arrive in `crosslyConnect(_:didFinishWith:)` as `.connected`, `.blocked(reason:)` or `.oauth`. SwiftUI apps use the view wrapper with view builders for the loading, blocked and controls slots.

## Android

The library is not on Maven Central yet. Until it is, add the `connect` (and `connect-compose`) modules from [crossly-dev/crossly-connect-android](https://github.com/crossly-dev/crossly-connect-android) to your build; the coordinates below are the ones it will publish under.

```kotlin
dependencies {
  implementation("net.crossly.connect:connect:0.1.0")
  implementation("net.crossly.connect:connect-compose:0.1.0") // Jetpack Compose apps
}
```

```kotlin
private val connect = registerForActivityResult(CrosslyConnectContract()) { result ->
  when (result) {
    is ConnectResult.Connected -> showToast("Connected")
    is ConnectResult.Blocked -> showConnectFromComputer(result.reason)
    is ConnectResult.OAuth -> pollSessionStatus(result.sessionId)
    null -> Unit
  }
}
connect.launch(ConnectSession.fromJson(sessionJsonFromYourServer))
```

Brand it by subclassing `CrosslyConnectActivity`, or use `CrosslyConnectView` / the composable with your own slots.

## Flutter

```yaml
dependencies:
  crossly_connect:
    git:
      url: https://github.com/crossly-dev/crossly-connect-flutter
      ref: v0.1.0
```

(pub.dev: `crossly_connect: ^0.1.0` once it is published there.)

```dart
import 'package:crossly_connect/crossly_connect.dart';

final cap = await CrosslyConnect.canProxy();
if (!cap.ok) return showConnectFromComputer(cap.reason!);

CrosslyConnectView(
  session: ConnectSession.fromJson(json),
  onResult: (r) {
    switch (r) {
      case ConnectResultConnected(): showToast('Connected');
      case ConnectResultBlocked(:final reason): offerDesktop(reason.wireName);
      case ConnectResultOAuth(): pollSessionStatus(r.sessionId);
    }
  },
);
```

## Good practice

- Create a new connect session for every attempt; never cache one.
- Do not log the session: it carries the upload token and the relay token.
- Pass `clearCookiesFirst` (or the platform equivalent) when the seller adds a **second** account, so the first account's session is not reused.
- Device checks that cannot be unit tested (the relay's proxy challenge on iOS 17/18, Android WebView proxy auth) are listed in each SDK's README; run them on real devices before launch.

---

<sub>Source: [https://crossly.net/docs/partner-connect-sdks](https://crossly.net/docs/partner-connect-sdks). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
