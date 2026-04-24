from core.events import domain_action_executed
from django.dispatch import receiver

from tracing.services.trace import create_trace


@receiver(domain_action_executed)
def handle_domain_action(sender, instance, user=None, payload=None, **kwargs):
    """
    Listens for domain actions across the entire application and automatically
    generates a generic audit trace for them if a payload is provided.
    """
    if payload:
        create_trace(instance=instance, user=user, payload=payload)
