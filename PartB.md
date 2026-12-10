# Part B: Where Should the Cafe Keep Its Data?

## Q4: Know Your Databases

| | AsyncStorage | SQLite (Expo) | Supabase | Firebase Firestore |
|---|---|---|---|---|
| Official docs | [link](https://react-native-async-storage.github.io/async-storage/) | [link](https://docs.expo.dev/versions/latest/sdk/sqlite/) | [link](https://supabase.com/docs) | [link](https://firebase.google.com/docs/firestore) |
| Storage structure | Key-value pairs, unstructured | Relational SQL tables | PostgreSQL relational tables | NoSQL documents in collections |
| Data handled best | Small flexible JSON values | Structured, linked tabular data | Structured, relational shared data | Flexible, nested document data |
| Offline support | Fully offline, on-device | Fully offline, on-device | Needs custom offline handling | Offline caching, depends on SDK |
| Ideal use case | Small settings and preferences | Offline structured local data | Shared data with user login | Real-time shared app data |
| Scalability | Single device, small data | Single device, larger data | Scales with database plan | Scales automatically with usage |

Every cell is 3 to 6 words. Verify the offline and scalability rows against the official docs before submitting.

## Q5: Decide for the Cafe

Design used in the app:

| Data | Database chosen | Reason (row from Q4 table) |
|---|---|---|
| a) Menu and prices, changed daily | Supabase | Shared data with user login: owner updates once and all phones read the same menu. |
| b) Favourites, stay on the phone | AsyncStorage | Fully offline, on-device, and suited to small settings data. |
| c) Cart before order | AsyncStorage | Small flexible JSON values stored on the device until the order is placed. |
| d) Confirmed orders, staff must see | Supabase | Structured, relational shared data: orders are rows that staff can query from one database. |
| e) Login session | AsyncStorage | Small token data, kept on the phone so the user stays logged in after restart. |

### Internet down for one hour

| Feature | Status | Why |
|---|---|---|
| Menu and prices | Stops | Supabase needs the network and has no built-in offline cache. |
| Favourites | Still works | AsyncStorage is fully offline, on-device. |
| Cart | Still works | AsyncStorage is fully offline, on-device. |
| Confirmed orders | Stops | Orders cannot reach Supabase, so staff cannot see them. |
| Login session | Still works | The token is stored on the phone. It may stop once it expires and needs a refresh. |

### Changed design

Move the menu from Supabase to Firestore. Firestore offers offline caching, so a menu loaded earlier stays visible when the internet drops. Now only confirmed orders stop during the outage.

Trade-off: the cached menu can show old prices until the phone reconnects, and the cache depends on the SDK used, so check the Firestore docs for React Native before relying on it. Orders still stop, because they must reach the staff in real time.
