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
