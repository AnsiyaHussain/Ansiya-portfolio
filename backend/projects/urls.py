from django.urls import path
from .views import PublicProjectList

urlpatterns = [
    path("projects/", PublicProjectList.as_view(), name="project-list"),
]
