from rest_framework import generics
from .models import Project, Skill, ContactMessage
from .serializers import ProjectSerializer, SkillSerializer, ContactMessageSerializer


# GET /api/projects/
class ProjectListView(generics.ListAPIView):
    queryset = Project.objects.all().order_by('order')
    serializer_class = ProjectSerializer


# GET /api/skills/
class SkillListView(generics.ListAPIView):
    queryset = Skill.objects.all().order_by('order')
    serializer_class = SkillSerializer


# POST /api/contact/
class ContactMessageCreateView(generics.CreateAPIView):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
