from django.contrib import admin
from django.urls import path, include
from api.views import admin_login, admin_logout

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('api.urls')),
    path('api/auth/login/', admin_login, name='admin_login'),
    path('api/auth/logout/', admin_logout, name='admin_logout'),
]
