from django.core.management.base import BaseCommand
from customers.models import Client, Domain
from datetime import datetime

class Command(BaseCommand):
    help = "Interactively create a new tenant"

    def handle(self, *args, **options):
        schema = input("スキーマ名を入力: ")
        name = input("テナント名を入力: ")
        paid = input("有効期限 (YYYY-MM-DD): ")
        on_trial = input("トライアル中? [y/N]: ").lower().startswith("y")

        tenant = Client(
            schema_name=schema,
            name=name,
            paid_until=paid,
            on_trial=on_trial
        )
        tenant.save()

        domain = input("ドメイン (例 tenant1.localhost): ")
        Domain.objects.create(
            domain=domain,
            tenant=tenant,
            is_primary=True
        )

        self.stdout.write(self.style.SUCCESS(f"テナント `{schema}` を作成しました。"))