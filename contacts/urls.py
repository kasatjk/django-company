from django.urls import path
from . import views

app_name = 'contacts'

urlpatterns = [
    path('', views.index, name='index'),
    path('ukraine/', views.ukraine, name='ukraine'),
    path('kosovo/', views.kosovo, name='kosovo'),
    path('transnistria/', views.transnistria, name='transnistria'),
]
