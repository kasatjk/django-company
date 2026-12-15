from django.urls import include, path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('management/', views.management, name='management'),
    path('management/<path:_>', views.management, name='management-catchall'),
    path('about/', views.about, name='about'),
    path('about/history/', views.about_history, name='about-history'),
    path('about/<path:_>', views.about, name='about-catchall'),
    path('news/', include('news.urls')),
    path('contacts/', include(('contacts.urls', 'contacts'), namespace='contacts')),
    path('contact/', include(('contacts.urls', 'contacts'), namespace='contact-alt')),
]
