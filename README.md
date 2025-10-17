# Personal Data Viewer (Angular)

An Angular application for viewing and managing Personal Identifiable Information (PII) data. This project demonstrates clean architecture, modern Angular features, and a polished user interface.

**Angular Version:** 20.3.0

## Features

### Dashboard / List View
- **Data Table**: Display all persons with Name, PII Types, and Data Sources Count
- **Search**: Real-time search by person name
- **Multi-select Filters**: Filter by multiple PII types simultaneously
- **Statistics Cards**: 
  - Total number of persons
  - Total PII items detected
  - Average data sources per person
- **Responsive Design**: Works seamlessly on desktop and mobile

### Detail View
- **Person Details**: Full name and overview statistics
- **PII Information**: All personal identifiable information displayed by type
- **Data Sources**: Complete list of documents, databases, emails, and chats
- **Dynamic Rendering**: All PII types rendered dynamically from JSON structure

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation

```bash
npm install
```

### Development Server

To start a local development server, run:

```bash
npm start
# or
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Usage

### Viewing the Dashboard
1. Start the development server
2. Navigate to `http://localhost:4200/`
3. View all persons in the data table
4. Use the search box to filter by name
5. Click on PII type chips to filter by specific types
6. View statistics at the top of the page

### Viewing Person Details
1. Click "View Details →" on any person row
2. See comprehensive PII information
3. Browse through all data sources
4. Click "← Back to Dashboard" to return

### Filtering Data
- **Search**: Type in the search box to filter by person name
- **PII Type Filters**: Click on any PII type chip to filter
- **Multi-select**: Select multiple PII types to see persons with ALL selected types
- **Clear Filters**: Click "Clear Filters" to reset all filters

## Data Structure

The application loads data from `/piis.json` with the following structure:

```typescript
interface Person {
  id: number;
  name: string;
  pii: Record<string, string[]>;  // Dynamic PII types
  dataSources: {
    documents: string[];
    databases: string[];
    emails: string[];
    chats: string[];
  };
}
```
