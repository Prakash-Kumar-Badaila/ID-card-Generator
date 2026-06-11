from django.db import models

# Create your models here.
class Student (models.Model):
    student_id = models.CharField(max_length = 20)
    name = models.CharField(max_length=100)
    roll_no =models.IntegerField()
    class_name = models.CharField(max_length=50)
    phone = models.CharField(max_length=30)
    address = models.TextField()
    photo = models.ImageField(upload_to ='students/' ,blank=True ,null=True)

    def __str__ (self):
        return self.name
