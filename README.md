# BuildNest

## About the project

BuildNest is a website for a contractor and building supplier. Visitors can browse products and ask for a quotation, and the contractor can keep track of customer projects.

Product categories:

- Builder supplies
- PVC doors and windows
- Aluminium doors and windows
- Wooden furniture
- Plywood
- Interior decor

The website has Home, Products and Contact us pages, plus an admin screen for managing projects.

## Architecture

```
Browser
   |
Angular app (buildnest-client)
   |  HTTP / JSON
ASP.NET Core Web API (BuildNest.Api)
   |
JSON file storage (projects.json)
```

| Layer | Technology | Responsibility |
|---|---|---|
| Front end | Angular 22 | Pages, navigation and forms |
| Back end | ASP.NET Core Web API, .NET 10 | Controllers, validation and data access |
| Storage | JSON file | Projects and quotation requests |

SQL Server Express will replace the JSON file. The database connection is not built yet.

### Folder structure

```
BuildNest
├── BuildNest.sln
├── BuildNest.Api          Web API
│   └── Controllers
└── buildnest-client       Angular app
    ├── public             Images
    └── src/app            Pages and components
```

## Prerequisites

- .NET 10 SDK
- Node.js 24.15 or later (24 LTS), which includes npm
- Visual Studio 2026 or Visual Studio Code
- Git
- SQL Server Express and SQL Server Management Studio, for the planned database
