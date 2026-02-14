# LocalStorage Object Management Project

## 📌 Project Description

This project demonstrates how to **store, retrieve, remove, and clear object data using LocalStorage in JavaScript**.

It allows users to enter:

* Name
* Age
* City

and perform LocalStorage operations using buttons.

This project is useful for beginners to understand:

* JavaScript Objects
* JSON
* LocalStorage
* DOM Manipulation

---

## 🚀 Features

* Store object data in LocalStorage
* Retrieve stored data
* Remove specific data
* Clear all LocalStorage data
* Display success and error messages

---

## 🛠 Technologies Used

* HTML5
* CSS3
* JavaScript
* LocalStorage API

---

## 📂 Project Structure

```
project-folder
│
├── object.html
├── object.css
├── object.js
└── README.md
```

---

## 💻 How It Works

### 1️⃣ Store Data

User enters data and clicks **Store Data**

JavaScript:

* Creates object
* Converts to JSON
* Stores in LocalStorage

Example:

```
{
 name: "Neha",
 age: "22",
 city: "Pune"
}
```

---

### 2️⃣ Retrieve Data

Click **Retrieve Data**

* Fetch data from LocalStorage
* Convert JSON to Object
* Display success message

---

### 3️⃣ Remove Data

Click **Remove Data**

* Deletes specific key from LocalStorage

---

### 4️⃣ Clear All Data

Click **Clear All Data**

* Clears entire LocalStorage
* Clears input fields

---

## 📸 UI Preview

Container includes:

* Input fields
* Buttons
* Status message

---

## 🎯 Learning Outcomes

After completing this project, you will understand:

* JavaScript Objects
* JSON.stringify()
* JSON.parse()
* localStorage.setItem()
* localStorage.getItem()
* localStorage.removeItem()
* localStorage.clear()

---

## 🔥 Example Code Snippet

```javascript
let person = {
 name: "Neha",
 age: "22",
 city: "Pune"
};

localStorage.setItem("jsonKey", JSON.stringify(person));
```

---

## 📌 Future Improvements

* Display data on UI instead of console
* Add validation
* Add edit/update feature

---

## 👩‍💻 Author

Neha Vaidya

Frontend Developer
Java Full Stack Developer (Learner)

---

## ⭐ GitHub

If you like this project, give it a ⭐ on GitHub.

---
