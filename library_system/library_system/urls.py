"""
URL configuration for library_system project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from rest_framework.decorators import api_view
from rest_framework.response import Response
from library.views import create_author, create_library # Replace your_app_name with your actual app folder name
from library import views
# We put the view directly in the urls file for a quick test
@api_view(['GET'])
def test_api(request):
    return Response({"message": "Connected to Django from Postman!"})

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/test/', test_api),
    path('', test_api),  # This is the URL for Postman
    path('api/author/', create_author),
    path('api/author/<int:pk>/', views.create_author),
    path('api/library/', create_library),
    path('api/library/<int:pk>/', views.create_library),
    path('api/books/', views.book_list),
    path('api/books/<int:pk>/', views.book_list),
]
