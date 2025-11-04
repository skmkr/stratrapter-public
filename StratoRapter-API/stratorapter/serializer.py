from rest_framework import serializers
from .models import AppSetting

#各モデルのシリアライザー定義

class AppSettingSerializer(serializers.ModelSerializer):
    '''
    アプリケーション
    '''
    class Meta:
        model = AppSetting
        fields = ['id', 'category', 'key', 'value', 'description', 'created_at', 'updated_at']
        
        

class AppSettingMapSerializer(serializers.Serializer):
    """
    { [key: string]: string } 相当のルート辞書型
    """
    # __root__ フィールドを定義するだけで、SerializerExtension が置き換える
    __root__ = serializers.DictField(
        child=serializers.CharField(),
        help_text="任意のキーと文字列のペア"
    )

    class Meta:
        ref_name = "AppSettingMap"