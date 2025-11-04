from django.db import models
from django_tenants.models import TenantMixin, DomainMixin

class Client(TenantMixin):
    """
    schema_name をスキーマ名として使い、
    auto_create_schema=True で保存時に自動でスキーマを生成します。
    """
    name = models.CharField(max_length=100)
    paid_until = models.DateField()
    on_trial = models.BooleanField(default=True)

    auto_create_schema = True

class Domain(DomainMixin):
    """
    サブドメイン（例: tenant1.localhost）と Client を紐付けます。
    """
    pass