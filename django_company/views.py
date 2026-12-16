from django.shortcuts import render


def home(request):
    return render(request, 'home.html')


def management(request, _=None):
    return render(request, 'management.html')


def about(request, _=None):
    return render(request, 'about.html')


def about_history(request):
    return render(request, 'about_history.html')


def not_found(request, exception=None, **kwargs):
    return render(request, '404.html', status=404)
