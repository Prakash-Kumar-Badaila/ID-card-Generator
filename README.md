#  Student ID Card Generator (Full Stack Project)

A full-stack web application that allows users to create student records and automatically generate **ID cards with photo, QR code, and downloadable PDF format.

---

#  Features

- Add student details (name, roll, class, ID, phone)
- Upload student photo (stored in Django media)
- Auto-generate unique student ID
- Generate QR code for each student
- View student list in real-time
- Download ID card as PDF
- Responsive UI using React + Tailwind

---

## 🛠️ Tech Stack

### Frontend:
- React.js
- Axios
- Tailwind CSS
- qrcode.react
- jsPDF / html2canvas

### Backend:
- Django
- Django REST Framework (DRF)
- MySQL
- Pillow (for image handling)

---



### Backend (Django)

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py makemigrations
python manage.py migrate
python manage.py runserver