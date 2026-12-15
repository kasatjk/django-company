# Task: Build a Hybrid Multi-Page "Company Information" Django Web Application

## Objective
Create a Django web application using a hybrid architecture:
1. **Dedicated Django apps (`news`, `contacts`)** for domains that will store data and handle forms in future iterations.
2. **Centralized `path()` routing in the root project package (`company_site`)** for stateless informational pages and nested subroutes.
3. **Section-level catch-all routing** (`<path:_>`) that falls back to each section's landing view for unrecognized subpaths while preserving explicit subroutes.

Focus exclusively on project architecture, routing, view logic, and semantic HTML structure—do not write custom CSS, inline styles, or include styling frameworks.

## Project Structure
```text
company_site/
├── manage.py
├── requirements.txt
├── company_site/
│   ├── __init__.py
│   ├── settings.py
│   ├── urls.py
│   ├── views.py
│   └── wsgi.py
├── news/
│   ├── __init__.py
│   ├── apps.py
│   ├── forms.py
│   ├── models.py
│   ├── urls.py
│   ├── views.py
│   └── templates/
│       └── news/
│           └── index.html
├── contacts/
│   ├── __init__.py
│   ├── apps.py
│   ├── forms.py
│   ├── models.py
│   ├── urls.py
│   ├── views.py
│   └── templates/
│       └── contacts/
│           └── index.html
└── templates/
    ├── base.html
    ├── home.html
    ├── management.html
    ├── about.html
    └── about_history.html
```

## Routing & Catch-All Architecture

### 1. Root URL Configuration (`company_site/urls.py`)
| URL Prefix / Pattern | Target | URL Name / Namespace | Template |
| :--- | :--- | :--- | :--- |
| `''` | `views.home` | `name='home'` | `home.html` |
| `'management/'` | `views.management` | `name='management'` | `management.html` |
| `'management/<path:_>'` | `views.management` | `name='management-catchall'` | `management.html` |
| `'about/'` | `views.about` | `name='about'` | `about.html` |
| `'about/history/'` | `views.about_history` | `name='about-history'` | `about_history.html` |
| `'about/<path:_>'` | `views.about` | `name='about-catchall'` | `about.html` |
| `'news/'` | `include('news.urls')` | `namespace='news'` | `news/index.html` |
| `'contacts/'` | `include(('contacts.urls', 'contacts'), namespace='contacts')` | `namespace='contacts'` | `contacts/index.html` |
| `'contact/'` | `include(('contacts.urls', 'contacts'), namespace='contact-alt')` | `namespace='contact-alt'` | `contacts/index.html` |

### 2. App URL Configurations (`news/urls.py` and `contacts/urls.py`)
Define `app_name` (`'news'` and `'contacts'` respectively) and declare two routes in each app:
1. `path('', views.index, name='index')`
2. `path('<path:_>', views.index, name='catchall')`

### Routing Constraints
1. **Strict Precedence Order:** Declare exact base routes and explicit subroutes (e.g., `about/history/`) **before** the section's `<path:_>` catch-all route in both `company_site/urls.py` and app `urls.py` files.
2. **Direct 200 Resolution:** Omit trailing slashes after `<path:_>` (e.g., `about/<path:_>` and `<path:_>`) so both `/news/2026` and `/news/2026/` resolve directly with `200 OK` without `301` redirects.
3. **Namespace Isolation:** Mount `contacts.urls` under distinct instance namespaces (`contacts` and `contact-alt`) to prevent Django `urls.W005` duplicate namespace warnings.
4. **Root Isolation:** Unmatched top-level paths (e.g., `/unknown/`) must return `404 Not Found`.

## Implementation Specifications
1. **Settings (`company_site/settings.py`):**
   - Add `'news'` and `'contacts'` to `INSTALLED_APPS`.
   - Set `TEMPLATES[0]['DIRS'] = [BASE_DIR / 'templates']` and keep `'APP_DIRS': True`.
   - Keep default `APPEND_SLASH = True`.
2. **Views (`company_site/views.py`, `news/views.py`, `contacts/views.py`):**
   - Implement function-based views (`home`, `management`, `about`, `about_history` in `company_site/views.py`; `index` in `news/views.py` and `contacts/views.py`).
   - Every view bound to a `<path:_>` catch-all route must accept `_=None` (e.g., `def about(request, _=None):` and `def index(request, _=None):`) to prevent `TypeError` on keyword arguments.
3. **App Scaffolding (`models.py`, `forms.py`, `apps.py`):**
   - Provide valid `AppConfig` classes in `news/apps.py` and `contacts/apps.py`.
   - Include clean stub files for `models.py` and `forms.py` in both apps, ready for future schema and form additions.
4. **Templates:**
   - `templates/base.html`: Valid HTML5 boilerplate with a `<nav>` linking via `{% url %}` to `'home'`, `'news:index'`, `'management'`, `'about'`, `'about-history'`, and `'contacts:index'`, plus `{% block content %}{% endblock %}`.
   - Section templates: Extend `base.html` and render minimal, unstyled semantic HTML (`<h1>`, `<p>`, or `<ul>`) identifying the active page.
5. **Dependencies (`requirements.txt`):** Pin `Django>=5.0,<6.0`.

## Deliverables
Provide the complete file contents for `requirements.txt`, `company_site/settings.py` (relevant `INSTALLED_APPS` and `TEMPLATES` settings), `company_site/urls.py`, `company_site/views.py`, all files in `news/` and `contacts/`, and all HTML templates.
