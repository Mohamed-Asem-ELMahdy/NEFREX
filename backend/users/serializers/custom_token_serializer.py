from rest_framework_simplejwt.serializers import TokenObtainPairSerializer


class CustomTokenSerializer(TokenObtainPairSerializer):
    def validate(self, data):
        data['email'] = data['email'].lower()
        return super().validate(data)

    def get_token(cls, user):

        token = super().get_token(user)

        token['username'] = user.username
        token['email'] = user.email
        token['status'] = user.status
        if user.org_unit:
            token['org_unit'] = {
                'id': str(user.org_unit.id),
                'name': user.org_unit.name,
            }
        else:
            token['org_unit'] = None

        return token
