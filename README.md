# Brio – Login/Signup Interface

A responsive, mobile-friendly login and signup interface designed with simplicity and modern aesthetics in mind. Built using HTML, CSS, and vanilla JavaScript, this project features a sleek dual-panel layout with smooth transitions and accessibility considerations.

## ✨ Features

- ✅ **Dual panel layout**: Sign up on the left, login on the right
- 📱 **Mobile responsive**: Panels toggle for smaller screens
- 🎨 **Stylish UI**: Clean typography and modern visuals
- 🔒 **Form validation**: Basic HTML5 password strength enforcement
- 🎥 **Animated panel transitions** for a polished user experience
- 🌙 **Overlay box**: Adds a dynamic visual focal point

## 🖼 Preview

![Brio UI Preview - Sign Up](assets/Brio-Signup.png)
![Brio UI Preview - Login](assets/Brio-Login.png)

## 🚀 Getting Started

To run this project locally:

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/brio-auth-ui.git
   cd brio-auth-ui
   ```

2. **Open `index.html` in your browser**:
   You can double-click it, or serve with a local development server such as:

   ```bash
   # Using Python 3.x
   python -m http.server
   ```

3. Navigate to:
   ```
   http://localhost:8000
   ```

---

## 🛠 Tech Stack

- HTML5
- CSS3 (Flexbox, Media Queries)
- JavaScript (vanilla)

Fonts used:
- [Jost](https://fonts.google.com/specimen/Jost)
- [EB Garamond](https://fonts.google.com/specimen/EB+Garamond)

---

## 📂 Project Structure

```
├── index.html        # Main HTML structure
├── styles.css        # UI styling and responsive layout
├── app.js            # JavaScript interactivity
├── assets/           # Placeholder for logos or images
```

---

## ⚙️ Functionality

### Signup Panel
- Includes email and password inputs
- Password must be at least 8 characters with a number, uppercase, and lowercase letter
- Submits form via `app.js` (placeholder logic)

### Login Panel
- Includes "Forgot Password?" link
- Allows switching back and forth between panels

---

## 📱 Responsive Design

On screens smaller than `900px`, the panels switch to toggle mode. Only one is shown at a time with a smooth fade animation and layout adapts accordingly.

---

## 📌 To Do

- [ ] Connect backend or Firebase authentication
- [ ] Add password visibility toggle
- [ ] Implement forgot password functionality
- [ ] Add form submission loading indicator

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 💡 Inspiration

This UI was built as part of a web authentication module, focusing on clean design and usability for financial or productivity-related apps.
