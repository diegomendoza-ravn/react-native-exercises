# Setup ORM and implement DB model

For this exercise we will create the DB for an app that lets the user create posts and post comments. We will use the `typeorm` library to create the DB and the `react-native-sqlite-storage` library to store the data in the app.

## Rules

- The user should be able to create and delete posts
- The user should be able to create and delete post comments
- The posts and post comments should be stored in the app's DB and should persist across app launches
- The post has the columns: id, title, createdDatetime
- The post comment has the columns: id, postId, content, createdDatetime
