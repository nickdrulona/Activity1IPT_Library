from django.shortcuts import render
from .models import Author, Library
from .serializers import AuthorSerializer, LibrarySerializer, BookSerializer
from django.shortcuts import get_object_or_404

# Create your views here.
from rest_framework.decorators import api_view
from rest_framework.response import Response

from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Author, Library, Book
from .serializers import AuthorSerializer, LibrarySerializer, BookSerializer

@api_view(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])
def create_author(request, pk=None):
    # GET ALL
    if request.method == 'GET':
        authors = Author.objects.all()
        serializer = AuthorSerializer(authors, many=True)
        return Response(serializer.data)

    # CREATE NEW
    if request.method == 'POST':
        serializer = AuthorSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)

    # UPDATE (PUT = Full, PATCH = Partial)
    if request.method in ['PUT', 'PATCH']:
        author = get_object_or_404(Author, pk=pk)
        # partial=True allows PATCH to only update the fields you send
        serializer = AuthorSerializer(author, data=request.data, partial=(request.method == 'PATCH'))
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)

    # DELETE
    if request.method == 'DELETE':
        author = get_object_or_404(Author, pk=pk)
        author.delete()
        return Response({"message": "Author deleted successfully!"}, status=204)

@api_view(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])
def create_library(request, pk=None):
    if request.method == 'GET':
        libraries = Library.objects.all()
        serializer = LibrarySerializer(libraries, many=True)
        return Response(serializer.data)

    if request.method == 'POST':
        serializer = LibrarySerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)

    if request.method in ['PUT', 'PATCH']:
        library = get_object_or_404(Library, pk=pk)
        serializer = LibrarySerializer(library, data=request.data, partial=(request.method == 'PATCH'))
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)

    if request.method == 'DELETE':
        library = get_object_or_404(Library, pk=pk)
        library.delete()
        return Response({"message": "Library deleted successfully!"}, status=204)

@api_view(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])
def book_list(request, pk=None):
    if request.method == 'GET':
        if pk is not None:
            # If an ID is in the URL, get that specific book
            book = get_object_or_404(Book, pk=pk)
            serializer = BookSerializer(book)
            return Response(serializer.data)
        else:
            # If NO ID is in the URL, get everything
            books = Book.objects.all()
            serializer = BookSerializer(books, many=True)
            return Response(serializer.data)

    if request.method == 'POST':
        serializer = BookSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)

    if request.method in ['PUT', 'PATCH']:
        book = get_object_or_404(Book, pk=pk)
        serializer = BookSerializer(book, data=request.data, partial=(request.method == 'PATCH'))
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)

    if request.method == 'DELETE':
        book = get_object_or_404(Book, pk=pk)
        book.delete()
        return Response({"message": "Book deleted successfully!"}, status=204)