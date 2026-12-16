from django.shortcuts import render


def index(request, _=None):
    return render(request, 'contacts/index.html')


def ukraine(request):
    return render(request, 'contacts/ukraine.html')


def kosovo(request):
    return render(request, 'contacts/kosovo.html')


def transnistria(request):
    return render(request, 'contacts/transnistria.html')
