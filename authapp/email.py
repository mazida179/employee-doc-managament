from djoser import email
from django.template.loader import get_template

class AwesomeActivationEmail(email.ActivationEmail):
    template_name = 'email/activation.html'
    
    def render(self):
        print("template_name:", self.template_name)
        print("template:", get_template(self.template_name))
        return super().render()