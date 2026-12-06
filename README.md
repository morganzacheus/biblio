# Biblio

*For Readers & Writers.*

## Project Overview

Biblio is a React-based literary platform designed to facilitate literary discovery, personal reading management, and community
engagement. The application provides readers with a centralized space to discover literature, organize personal reading 
collections, establish book clubs, develop reading schedules, and record their thoughts through ratings and reviews.

Biblio approaches reading as both an individual and collaborative experience. Rather than functioning solely as a book-tracking
application, it seeks to encourage meaningful engagement with literature and the diverse perspectives of its readers.

The current version establishes the foundational functionality of the platform, with future development intended to expand its
collaborative capabilities and introduce creative writing workshops.

---

## Intended Audience

Biblio is intended for recreational readers, literary enthusiasts, book club participants, and individuals seeking to engage 
with literature through personal reflection and collaborative discussion. Future development will expand this audience to 
include creative writers seeking opportunities for feedback and peer engagement.

## Application Features

### Dashboard

The Dashboard serves as the central landing page of the application and provides users with an overview of their literary 
activities.

- Upcoming reading milestones and notifications
- Currently reading books
- Curated book recommendations
- Mock book club recommendations
- Multimedia representing literary communities

### Discover

The Discover page integrates the Open Library API to facilitate literary discovery.

- Search for books by title or author
- Retrieve book covers, authors, and publication information
- Add books to personal or club shelves
- View overall ratings derived from locally stored public ratings

### Clubs

The Clubs page establishes the foundation for collaborative reading management.

- Create and manage book clubs
- Maintain independent club bookshelves
- Update club reading statuses
- Create reading milestones
- View reading schedules through an interactive calendar or chronological list

### Profile

The Profile page allows users to manage their individual reading experiences.

- Maintain a personal bookshelf
- Categorize books by reading status
- Assign ratings using a half-star rating system
- Write and edit personal reviews
- Designate reviews as public or private
- View personal reading statistics

## Technologies Used

- **HTML and JSX:** Application structure and content
- **JavaScript:** Application logic, event handling, and data processing
- **React:** Component-based architecture and state management
- **Tailwind CSS:** Styling and responsive layouts
- **Vite:** Development environment and build tool
- **Open Library API:** External literary information
- **Local Storage:** Persistent browser-based data storage
- **Visual Studio Code:** Development and code editing

## Component Architecture

Biblio utilizes a modular, component-based architecture to separate functionality, improve code organization, and encourage component reusability.

The primary application component, `App.jsx`, manages application-wide state and navigation. Individual pages receive relevant data and functions through props.

Reusable components include:

- `Navbar.jsx` and `Footer.jsx` — application-wide navigation and branding
- `BookCard.jsx` — presentation and management of book information
- `StatCard.jsx` — presentation of reading statistics
- `StarRating.jsx` — interactive book ratings
- `BookReviews.jsx` — personal review management
- `OverallRatings.jsx` — presentation of overall book ratings
- `ClubCards.jsx` — presentation of book club information
- `ReadingSchedule.jsx` — organization of club reading schedules
- `ReadingCalendar.jsx` — interactive calendar functionality
- `MilestonePopover.jsx` — viewing and creating reading milestones
- `MilestoneList.jsx` — chronological presentation of reading milestones
- `UpcomingNotifications.jsx` — presentation of upcoming reading obligations
- `CurrentReads.jsx` — presentation of currently reading books
- `RecommendedBooks.jsx` — curated literary recommendations
- `RecommendedClubs.jsx` — mock club recommendations
- `VideoPanel.jsx` — reusable multimedia presentation

## State and Data Management

Biblio utilizes React's `useState` and `useEffect` hooks to manage application data and respond to user interactions.

Props facilitate communication between parent and child components, allowing information and functionality to be shared throughout the application.

Browser local storage preserves personal bookshelves, book clubs, ratings, reviews, and reading milestones between sessions.

Conditional rendering allows the interface to adapt dynamically to user activity, available information, and application state.

## API Integration

Biblio integrates the Open Library API to retrieve literary information dynamically. The application uses JavaScript's Fetch API and asynchronous functions to request and process JSON data.

Retrieved information includes book titles, author names, publication years, unique identifiers, and cover image identifiers.

The Open Library Covers API provides corresponding book cover images.

- Open Library: https://openlibrary.org/
- API Documentation: https://openlibrary.org/developers/api

## Design Rationale

Biblio's visual identity is intended to communicate literary sophistication, creativity, warmth, and community.

The design incorporates serif typography, an editorial layout, and a color palette that establishes relationships between different aspects of the application.

| Color | Hex Code | Design Purpose |
|---|---|---|
| Forest Green | `#1B4031` | Reading and community |
| Deep Plum | `#2D182F` | Creative writing and future workshops |
| Espresso Brown | `#56392F` | Warmth and editorial identity |
| Dusty Rose | `#CB7B91` | Individuality and expression |
| Muted Gold | `#EED37E` | Emphasis and visual accents |
| Soft White | `#F6F5FD` | Balance and readability |

Multimedia was incorporated intentionally to emphasize people, community, diversity, and movement. Rather than representing literature exclusively through static book covers, Biblio seeks to communicate the human experiences associated with reading.

## Responsiveness and Accessibility

Biblio utilizes CSS Grid, Flexbox, and responsive Tailwind CSS utilities to accommodate different screen sizes.

Accessibility considerations incorporated during development include:

- Semantic HTML elements
- Alternative text for book cover images
- Descriptive form labels
- Keyboard focus indicators
- Appropriately sized interactive elements
- Reduced-motion preferences for automatic video playback
- Visual feedback for interactive elements

Comprehensive accessibility and cross-device testing remain areas for continued development.

## Installation and Usage

To run Biblio locally, Node.js and npm are required.

1. Clone or download the project repository.
2. Open the project directory in Visual Studio Code.
3. Open the integrated terminal.
4. Install the project dependencies:

   `npm install`

5. Start the development server:

   `npm run dev`

6. Open the local URL provided in the terminal.

## Current Limitations

Biblio is currently a functional front-end prototype rather than a fully deployed multi-user platform.

- Application data is stored locally within the user's browser.
- User authentication and server-side databases have not been implemented.
- Public reviews and book clubs are not synchronized between different users.
- Recommended books are curated rather than personalized.
- Recommended clubs represent fictional communities.
- Literary search results depend on the availability and accuracy of Open Library data.
- Certain planned features remain incomplete.

## Future Development

Future development of Biblio may include:

- User accounts and authentication
- Shared databases and multi-user collaboration
- Club-specific reviews and customizable rating systems
- Dedicated book information and review pages
- Reading milestone editing and completion tracking
- Personalized literary recommendations
- Creative writing workshops and peer feedback
- Additional accessibility and usability improvements

## AI-Assisted Development 

## AI Assistance and Human Contributions

ChatGPT, a generative artificial intelligence tool developed by OpenAI, was used throughout the development of Biblio as a
programming assistant, educational resource, and troubleshooting tool. AI contributed substantially to code generation,
explanations of programming concepts, and technical problem-solving. However, the application's conceptual development,
intended functionality, information architecture, and creative direction were guided by my own interests and decisions.
Throughout development, I evaluated, modified, and occasionally rejected AI-generated suggestions to better align the
application with my intended vision. For instance, before my own revisions and tinkering, the ClubsDetails page was overwhelmed
with boxes for the Milestone, List View, and Calendar View functions. Similarly, in the Dashboard, I personally analyzed
relavent brands (e.g. GoodReads and Barnes & Nobles) because I was not sure how to develop that page. When I came up with the
idea to include videos to oppose the common, still pictures I observed from my case studies, ChatGBT wanted to pile all the 
videos in a box together; I revised the layout on paper, from my own mind, first, then input language into ChatGBT for it to 
understand the design changes I wanted to replace its suggestion with. I independently selected and prepared multimedia assets, refined the color palette,
adjusted layouts, and established relationships between various application features. The development process also
involved human errors, including inconsistent variable names, incorrect file paths, improperly nested functions,
and missing props. I resolved several of these issues independently through the browser's developer console,
code examination, and experimentation, while others required additional AI assistance. As the project progressed,
I became increasingly comfortable interpreting error messages, modifying existing code, and understanding the
relationships between React components. Ultimately, Biblio represents an AI-assisted development process that required human
creativity, critical thinking, technical problem-solving, and continuous evaluation rather than the passive acceptance of
AI-generated content.

## Credits and Acknowledgments

Literary information and book cover images are provided by Open Library.

Biblio was developed using React, Tailwind CSS, and Vite as part of an academic project exploring front-end development and
technical communication.