from django.conf import settings
from django.conf.urls.static import static
from django.urls import include, path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('management/', views.management, name='management'),
    path('about/', views.about, name='about'),
    path('about/history/', views.about_history, name='about-history'),
    path('news/', include('news.urls')),
    path('contacts/', include(('contacts.urls', 'contacts'), namespace='contacts')),
    path('contact/', include(('contacts.urls', 'contacts'), namespace='contact-alt')),
]

handler404 = 'django_company.views.not_found'

if settings.DEBUG:
    urlpatterns += static('/assets/', document_root=settings.BASE_DIR / 'assets')

urlpatterns += [
    path('<path:_>', views.not_found, name='not-found'),
]
