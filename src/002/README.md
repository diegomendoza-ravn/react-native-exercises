# Recreate the whole current navigation flow

```ascii
navigation/
├─ unauthenticated/
│  ├─ login/
│  │ ├─ connect-to-domain
│  │ ├─ sign-in
│  │ ├─ select-site
│  ├─ reset-password
├─ authenticated/
   ├─ actions
   ├─ logs/
   │ ├─ log-list
   │ ├─ log-details
   ├─ assets/
   │ ├─ asset-list
   │ ├─ asset-details
   ├─ documents/
   │ ├─ document-list
   │ ├─ document-details
   ├─ settings
```

## Rules

- Stack navigators (navigation/, unauthenticated/, login/, logs/, assets/, documents/)
- Tab navigators (authenticated/)
- The root navigator should be the one to decide which navigator to render, authenticated or unauthenticated
- If the user is authenticated the first screen to show should be navigation/authenticated/actions
- If the user is not authenticated the first screen to show should be navigation/unauthenticated/login/connect-to-domain
- The sequence for the login navigation is: connect-to-domain -> sign-in -> select-site
- The sequence for the logs navigation is: log-list -> log-details
- The sequence for the assets navigation is: asset-list -> asset-details
- The sequence for the documents navigation is: document-list -> document-details
- The user should be able to navigate to the reset password screen from the sign in screen

## Extra points

- Define the types for the navigation
