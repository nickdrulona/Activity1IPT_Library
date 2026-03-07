from django.apps import AppConfig
from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['GET'])
def test_api(request):
    return Response({"message": "Connected to Django from Postman!"})


class LibraryConfig(AppConfig):
    name = 'library'
