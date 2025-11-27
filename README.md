# **ExploreHub**

ExploreHub is an interactive world-map video discovery platform built with React and Node.js. Users can click on regions of the world to load curated travel videos, view detailed video pages, search content, and save favourites. All videos are retrieved through the Pexels API.

## **Features**

### **Interactive Exploration**
- Clickable world map interface
- Region based video fetching
- Curated holiday friendly locations for each continent

### **Video System**
- Dedicated video page
- Video playback with progress saving
- Video cards showing thumbnail, title, country and continent

### **User Accounts**
- Register and login
- Password hashing with bcrypt
- JWT authentication
- Favourite videos stored per user
- Watch progress saved per user

### **Search**
- Search videos using the Pexels API
- Results displayed using the same card system as other content

### **Performance**
- Server side caching for global and regional videos
- Lightweight backend architecture
- Fast Vite powered frontend build

## **Tech Stack**

### **Frontend**
- React
- React Router
- Vite
- React Icons

### **Backend**
- Node.js
- Express
- Pexels API integration
- bcrypt
- JSON Web Tokens
- Local JSON based user database
