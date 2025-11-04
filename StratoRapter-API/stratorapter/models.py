from django.db import models
from django.contrib.gis.db import models as gis_models

# Create your models here.

class Feature(models.Model):
    '''
        地物管理テーブル
    '''
    layer_name: models.CharField        = models.CharField(max_length=100)
    feature_id: models.CharField        = models.CharField(max_length=100, db_index=True)
    geom: gis_models.GeometryField      = gis_models.GeometryField(srid=4326)
    created_at: models.DateTimeField    = models.DateTimeField(auto_now_add=True)
    updated_at: models.DateTimeField    = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['layer_name', 'feature_id'],
                name='unique_layer_feature'
            )
        ]

class AttributeContainer(models.Model):
    '''
        属性データ
    '''
    # Feature を参照するフィールドを feature ではなく feature_ref と命名
    feature_ref:models.ForeignKey = models.ForeignKey(
        Feature,
        on_delete= models.SET_NULL,
        null=True,
        related_name='attribute_containers'
    )
    layer_name: models.CharField            = models.CharField(max_length=100)  # 論理テーブル名
    attribute_id: models.BigIntegerField    = models.BigIntegerField()
    data: models.JSONField                  = models.JSONField(default=dict)         # 実データ
    created_at: models.DateTimeField        = models.DateTimeField(auto_now_add=True)
    updated_at: models.DateTimeField        = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['layer_name', 'attribute_id'],
                name='unique_attribute'
            )
        ]

class AttributeDefinition(models.Model):
    '''
        属性の定義
    '''
    layer_name: models.CharField            = models.CharField(max_length=100)  # AttributeContainer.layer_nameと紐づく
    attribute_key: models.BigIntegerField   = models.BigIntegerField()      # AttributeContainer.attribute_idと紐づく
    label: models.CharField                 = models.CharField(max_length=200)  # data の各キー名
    label_disp_name: models.CharField       = models.CharField(max_length=50)   # 画面表示名
    data_type: models.CharField             = models.CharField(max_length=50)
    validation_rule: models.JSONField       = models.JSONField(default=dict)
    code_map: models.CharField              = models.CharField(max_length=100)
    required: models.BooleanField           = models.BooleanField(default=False)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['layer_name', 'attribute_key', 'label'],
                name='unique_attribute_definition'
            )
        ]

class AttributeCodeContainer(models.Model):
    '''
        コード
    '''
    code_type: models.CharField  = models.CharField(max_length=50)
    code_key: models.CharField   = models.CharField(max_length=50)
    code_value: models.CharField = models.CharField(max_length=100)
    order: models.CharField      = models.CharField(max_length=100)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['code_type', 'code_key'],
                name='unique_code'
            )
        ]

class AppSetting(models.Model):
    '''
        アプリケーション設定
    '''
    category: models.CharField          = models.CharField(max_length=50)          # 分類
    key: models.CharField               = models.CharField(max_length=100)         # 設定名
    value: models.JSONField             = models.JSONField(blank=True, null=True) # 値
    description: models.CharField       = models.CharField(max_length=200, blank=True)
    created_at: models.DateTimeField    = models.DateTimeField(auto_now_add=True)
    updated_at: models.DateTimeField    = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['category', 'key'],
                name='unique_appsetting'
            )
        ]
