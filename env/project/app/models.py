from django.db import models

class Employee(models.Model):
    name = models.CharField(max_length=100)
    age = models.IntegerField()
    salary = models.FloatField()
    position = models.CharField(max_length=100)

    def __str__(self):
        return self.name
    
