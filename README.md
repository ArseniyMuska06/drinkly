# Drinkly

🇬🇧 English | 🇺🇦 Українська

---

# 🇬🇧 English

## About

Drinkly is a simple web application that helps users track how much water they drink throughout the day.

The main goal of this project is to demonstrate a straightforward implementation using React and `localStorage`.

> **Note**
>
> This project was not developed as a production-ready application and is not intended for public deployment. It is published only for people who want to understand how this application is implemented.

---

## How it works

### First launch

When the application is opened for the first time, it asks the user:

- how many liters of water they want to drink per day;
- which drink container sizes they use (for example: a glass of water, a 0.5 L bottle, a 1 L bottle, etc.).

After clicking **Done**, the application saves this information in `localStorage`.

---

### Daily tracking

The home page displays:

- the daily water goal;
- a progress indicator showing how much water has been consumed;
- buttons for each configured drink container.

When the user clicks one of these buttons:

- the corresponding amount of water is added to today's progress;
- the progress indicator is updated.

The application also provides an **Undo** button that removes the most recently added drink.

Users can continue adding drinks even after reaching 100% of their daily goal.

---

### Daily reset

Every time the application starts, it:

1. Gets the current date.
2. Reads the saved statistics from `localStorage`.
3. Compares today's date with the stored date.

If the dates are different, the application automatically:

- updates the stored date;
- resets today's consumed water amount;
- clears the drink history.

This allows the application to automatically start a new tracking day.

---

## Data storage

The application stores its data locally using `localStorage`, including:

- daily water goal;
- configured drink container sizes;
- current day's statistics;
- drink history (used for the Undo feature).

---

# 🇺🇦 Українська

## Про проєкт

Drinkly — це простий веб-застосунок для відстеження кількості випитої води протягом дня.

Основна мета цього проєкту — продемонструвати просту реалізацію застосунку на React із використанням `localStorage`.

> **Примітка**
>
> Цей проєкт не розроблявся як повноцінний продукт і не призначений для серйозного розміщення в інтернеті. Він опублікований лише для людей, які хочуть зрозуміти реалізацію цього застосунку.

---

## Принцип роботи

### Перший запуск

Під час першого запуску застосунок запитує:

- скільки літрів води потрібно випивати щодня;
- які об'єми є у ваших ємностей (наприклад: стакан води, пляшка 0.5 л, пляшка 1 л тощо).

Після натискання кнопки **Готово** ця інформація зберігається в `localStorage`.

---

### Відстеження випитої води

На головній сторінці відображаються:

- денна норма води;
- індикатор прогресу;
- кнопки для кожної налаштованої ємності.

Після натискання на кнопку:

- відповідний об'єм води додається до статистики поточного дня;
- індикатор прогресу оновлюється.

Також є кнопка **Скасувати**, яка видаляє останній доданий запис.

Навіть після досягнення 100% денної норми користувач може продовжувати додавати випиту воду.

---

### Оновлення статистики щодня

Під час кожного запуску застосунок:

1. Отримує поточну дату.
2. Зчитує статистику з `localStorage`.
3. Порівнює поточну дату із датою, що збережена.

Якщо дати не збігаються, застосунок автоматично:

- оновлює дату;
- скидає кількість випитої води;
- очищає історію випитої води.

Таким чином щодня автоматично починається новий цикл відстеження.

---

## Зберігання даних

Усі дані зберігаються локально в `localStorage`, зокрема:

- денна норма води;
- налаштовані об'єми ємностей;
- статистика поточного дня;
- історія випитої води (для функції **Скасувати**).