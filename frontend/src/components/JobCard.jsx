Importers/Callers: JobCard.jsx will be imported by JobSearch.jsx and potentially other components that need to display job cards.
Affected API: None directly; the component receives job data as props and uses react-router-dom for navigation.
Data schemas: Expects job object with properties: id, title, companyName, location, description, skills, experienceLevel, jobType, remote, postedAt, applyUrl.
User's verbatim instruction: continue