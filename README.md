# GumpCountryExplorer 🌍

**GumpCountryExplorer** is a modern country explorer application built with **React Native**. This app allows users to browse a comprehensive list of countries, perform real-time searches, filter by region, and save their favorite countries for quick access.

## 🚀 Key Features

* **Explore Countries**: A complete list of countries featuring *infinite scroll* (loading 15 items per fetch).
* **Search & Filter**: Real-time *server-side* search and regional filtering.
* **Detailed View**: In-depth information including population, currency, languages, and other relevant data.
* **Favorites System**: Save favorite countries locally for offline access.
* **Dark & Light Mode Support**: Adaptive UI that follows the device's system theme.

## 🛠️ Tech Stack & Libraries

This application utilizes the latest technologies in the mobile ecosystem:

* **Core**: [React Native v0.85](https://reactnative.dev/)
* **State Management**: [Zustand](https://github.com/pmndrs/zustand)
* **Navigation**: [React Navigation v7](https://reactnavigation.org/) (Stack & Tabs)
* **Storage**: [Async Storage](https://react-native-async-storage.github.io/async-storage/)
* **Icons**: [React Native Vector Icons](https://github.com/oblador/react-native-vector-icons)

## ⚙️ How to Run the Project Locally

### Prerequisites
* **Node.js**: >= v22.11.0
* **Android Studio** / **Xcode**
* **CocoaPods**: (For iOS users only)

### Steps

1.  **Clone Repository**
    ```bash
    git clone [https://github.com/aurelsondakh/CountryList.git](https://github.com/aurelsondakh/CountryList.git)
    cd GumpCountryExplorer
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Install Pods (iOS only)**
    ```bash
    cd ios && pod install && cd ..
    ```

4.  **Run Application**
    * **Android**: `npm run android`
    * **iOS**: `npm run ios`

---

## ⚠️ Limitations & Special Notes

* **Artificial Delay**: There is an intentional **3-second fetching delay** on every API request to demonstrate the **Skeleton Loading** implementation.
* **Pagination**: The country list uses an *Infinite Loading* system (15 items per load) to optimize performance and memory usage. This can be observed via the scroll indicator in the recording below.

## 📽️ Demo Video

Watch how the app works in the screen recording below:

👉 **[Link Screen Recording](https://drive.google.com/file/d/1DBZ1Z_eM786y7s4eiLcOSGI8vXzXUxxX/view?usp=sharing)**

---
**Created by Aurel Sondakh**