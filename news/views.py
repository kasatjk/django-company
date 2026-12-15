from django.shortcuts import render


def index(request, _=None):
    return render(request, 'news/index.html')
