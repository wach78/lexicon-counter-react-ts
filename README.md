# React + TypeScript + Vite

# Counter Dashboard – React & TypeScript Exercise

A small **learning exercise** built with React and TypeScript.

The purpose of this project is to practice React fundamentals such as components, props, state management, callbacks, state lifting, and working with arrays.

## Learning Goals

This exercise focuses on:

* Creating reusable React components
* Using TypeScript with React
* Passing data through props
* Passing callback functions through props
* Lifting state to a parent component
* Managing multiple counters in an array
* Adding and removing counters dynamically
* Resetting application state
* Working with reusable button components
* Styling components with Tailwind CSS

## Functionality

The application contains multiple counters that work together toward a shared target.

Each counter:

* Starts at `0`
* Can be increased up to a maximum value of `3`
* Becomes disabled when the maximum value is reached
* Can be removed from the dashboard

The application also includes:

* A shared progress counter
* A collector that stores completed points
* Automatic reset when the counters reach the target value of `10`
* Ability to add new counters
* Ability to remove counters
* A button to reset all counters and collected points

## Components

The application is divided into reusable components:

* `App` – manages the application state and shared logic
* `Counter` – displays and controls an individual counter
* `Collector` – displays the collected points
* `Button` – reusable button component with different variants

## Technologies

* React
* TypeScript
* Vite
* Tailwind CSS
* ESLint

## Installation

Clone the repository:

```bash
git clone https://github.com/wach78/lexicon-counter-react-ts.git
```

Navigate to the project directory:

```bash
cd lexicon-counter-react-ts
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Build

Create a production build:

```bash
npm run build
```

## Lint

Run ESLint:

```bash
npm run lint
```

## Project Purpose

This project was created as an **educational exercise** for practicing React and TypeScript.

The focus is on understanding React concepts and component communication rather than building a production-ready application.
