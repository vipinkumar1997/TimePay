import os


def _database_uri():
    uri = os.environ.get('DATABASE_URL') or 'sqlite:///site.db'
    if uri.startswith('postgres://'):
        uri = uri.replace('postgres://', 'postgresql://', 1)
    if uri.startswith('postgresql://'):
        uri = uri.replace('postgresql://', 'postgresql+psycopg2://', 1)
    return uri


class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY')
    SQLALCHEMY_DATABASE_URI = _database_uri()
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    if not SECRET_KEY:
        if os.environ.get('RENDER') or os.environ.get('FLASK_ENV') == 'production':
            raise RuntimeError(
                'SECRET_KEY environment variable is not set. '
                'Set it in your Render dashboard (Environment > Environment Variables).'
            )
        SECRET_KEY = 'dev-secret-key-do-not-use-in-production'
