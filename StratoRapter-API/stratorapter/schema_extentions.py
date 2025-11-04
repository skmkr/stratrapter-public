
from drf_spectacular.extensions import OpenApiSerializerExtension
from drf_spectacular.plumbing import build_basic_type
from stratorapter.views import AppSettingMapSerializer


class AppSettingMapSerializerExtension(OpenApiSerializerExtension):
    # ① ここで上記の Serializer クラスを直接指定
    target_class = AppSettingMapSerializer

    def map_serializer(self, auto_schema, direction):
        # ② ルート辞書型として出力するスキーマを返す
        return {
            "type": "object",
            "additionalProperties": build_basic_type("string"),
            "description": "任意のキーと文字列のペア"
        }