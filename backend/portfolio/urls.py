from django.urls import path
from .views import ProjectListView, SkillListView, ContactMessageCreateView

urlpatterns = [
    path('projects/', ProjectListView.as_view(), name='projects'),
    path('skills/', SkillListView.as_view(), name='skills'),
    path('contact/', ContactMessageCreateView.as_view(), name='contact'),
]