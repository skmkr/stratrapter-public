from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, serializers
from .serializer import AppSettingMapSerializer
from .models import AppSetting
from drf_spectacular.utils import extend_schema, inline_serializer

# Create your views here.
class HealthCheckView(APIView):
    '''
    生存確認用エンドポイント
    '''
    
    #NOTE: 一旦認証不要にする
    permission_classes : list= []
    authentication_classes : list = []
    serializer_class = None  # スキーマ警告回避用に明示（Noneでも良い）
    
    @extend_schema(responses=None)  
    def get(self, _request) -> Response:
        """ 
        Purpose: 
        """
        #TODO:DBのチェックもするようにする
        return Response({'status': 'OK'}, status=status.HTTP_200_OK)
        
    # end def


class AppSettingListView(APIView):
    authentication_classes = []
    permission_classes = []

    @extend_schema(
        operation_id="get_All",
        responses={200: AppSettingMapSerializer},
        parameters=[],    # クエリ／パスパラメータなし
        request=None,     # ボディなし
    )
    def get(self, _request) -> Response:
        qs = AppSetting.objects.all().order_by('category', 'key')
        result = {
            f"{obj.category}.{obj.key}": obj.value
            for obj in qs
        }
        return Response(result, status=status.HTTP_200_OK)