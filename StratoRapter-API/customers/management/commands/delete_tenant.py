from django.core.management.base import BaseCommand
from django_tenants.utils import get_tenant_model
from django.db import connection

class Command(BaseCommand):
    help = "対話形式でテナントを削除します"

    def handle(self, *args, **options):
        TenantModel = get_tenant_model()

        while True:
            schema = input("削除したいテナントの schema_name を入力してください（? で一覧表示）: ").strip()
            if schema == "?":
                print("=== テナント一覧 ===")
                for t in TenantModel.objects.all():
                    print(f"  - {t.schema_name} ({t.name})")
                continue

            try:
                tenant = TenantModel.objects.get(schema_name=schema)
            except TenantModel.DoesNotExist:
                print(f"❌ テナント '{schema}' は存在しません。")
                continue

            confirm = input(f"⚠ 本当にテナント '{schema}'（{tenant.name}）を削除しますか？ [y/N]: ").lower()
            if confirm == "y":
                tenant.delete()
                print(f"✅ テナント '{schema}' を削除しました。")
            else:
                print("キャンセルされました。")
            break
