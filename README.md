<img src="./assets/hero.svg" width="100%" alt="Sarfaraz Alam, software engineer for mobile and web. An isometric town built from four of his apps: a clinic, a QR-tagged car, a road hazard map and a quiz on a stack of books." />

<p align="center">
  <a href="mailto:sarfarajbabu748@gmail.com"><b>Email</b></a> &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="https://www.linkedin.com/in/sarfaraj-alam-536b51291/"><b>LinkedIn</b></a> &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="https://pub.dev/packages/taplatch"><b>pub.dev</b></a> &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="./index.html"><b>Portfolio source</b></a>
</p>

I build Android, iOS and web products with Flutter, React Native and Next.js, and I stay with them from the first screen to the store listing. Each building in the town above is an app I've worked on. I'm based in India and open to full-time and freelance work.

## Products

<table>
<tr>
<td width="50%" valign="top">
<img src="./assets/restore.svg" width="100%" alt="Isometric clinic with a medical cross on its roof" />

### Restore Health Services

Order medicine, book a blood test or consult a doctor, all from one app.

**The engineering problem:** three different healthcare journeys that have to feel like one product.

`Flutter` `Firebase` `REST APIs`

</td>
<td width="50%" valign="top">
<img src="./assets/sampark.svg" width="100%" alt="Phone scanning the QR code on a parked car" />

### Sampark

Scan the QR code on a vehicle to reach its owner.

**The engineering problem:** connecting two strangers while neither one sees the other's phone number.

`Flutter` `Supabase` `Firebase`

</td>
</tr>
<tr>
<td width="50%" valign="top">
<img src="./assets/roadpulse.svg" width="100%" alt="Map with pins marking road hazards" />

### RoadPulse

Report potholes, speed bumps and other hazards, then track them on a live map.

**The engineering problem:** turning reports from the road into a map and dashboard people can act on.

`Flutter` `Google Maps` `Dashboard`

</td>
<td width="50%" valign="top">
<img src="./assets/brainboost.svg" width="100%" alt="Quiz on a phone standing on a stack of books" />

### BrainBoost

Study lessons and practise multiple-choice questions.

**The engineering problem:** the whole study session has to work without a signal.

`Flutter` `Dart` `Offline storage`

</td>
</tr>
</table>

## Open source: TapLatch

<img src="./assets/taplatch.svg" width="100%" alt="A double tap on a plain button sends two requests. With TapLatch, the second tap is blocked and one request reaches the server." />

People double-tap submit buttons, and each extra tap can become a second booking. [TapLatch](https://pub.dev/packages/taplatch) is a Flutter button that ignores repeat taps while its async callback runs, then shows loading, success and cooldown states.

[![pub.dev version](https://img.shields.io/pub/v/taplatch?color=8fc33f&labelColor=0c1420&style=flat-square)](https://pub.dev/packages/taplatch)

```dart
TapLatchButton(
  label: 'Book now',
  loadingLabel: 'Booking...',
  cooldown: const Duration(seconds: 2),
  onPressed: () async {
    await bookingService.book(); // runs once, even on a double tap
  },
)
```

**Where it stops:** the latch protects one button on one device. Bookings, orders and payments still need idempotency on the server, because retries and second devices never touch the button.

## How I build

<img src="./assets/stack.svg" width="100%" alt="Four stacked layers: interface, services, data and delivery" />

| Layer | Tools |
| :-- | :-- |
| **Interface** | Flutter, Dart, React Native, Next.js |
| **Services** | REST APIs, Cloud Functions, third-party integrations |
| **Data** | Firebase, Supabase, Cloudinary, offline storage |
| **Delivery** | Postman, Firebase Hosting, Google Play, App Store |

## Activity

<img src="./assets/activity.svg" width="100%" alt="Current streak, best streak, yearly contributions and daily counts for the last 14 days" />

<sub>Counts come from the GitHub API plus <a href="./scripts/confirmed-days.json">calendar entries I verified</a>. The streak includes yesterday while today is still open.</sub>

<details>
<summary><b>See the year as a 3D city</b></summary>
<br />
<img src="./profile-3d-contrib/profile-night-rainbow.svg" width="100%" alt="A year of GitHub contributions drawn as a 3D city" />
<img src="https://raw.githubusercontent.com/thesarfaraj9794/thesarfaraj9794/output/github-snake-dark.svg" width="100%" alt="Snake moving through the contribution calendar" />
</details>

## Work with me

I'm looking for full-time roles, freelance apps and startup MVPs. Tell me what you're building at [**sarfarajbabu748@gmail.com**](mailto:sarfarajbabu748@gmail.com) or on [LinkedIn](https://www.linkedin.com/in/sarfaraj-alam-536b51291/).
