# settings.py

# Configurações da Tela
WIDTH = 800
HEIGHT = 600
FPS = 60

# Cores (R, G, B)
WHITE = (255, 255, 255)
BLACK = (0, 0, 0)
RED = (255, 0, 0)
GREEN = (0, 255, 0)
BLUE = (0, 0, 255)
YELLOW = (255, 255, 0)

# Configurações do Jogador
PLAYER_WIDTH = 50
PLAYER_HEIGHT = 40
PLAYER_SPEED = 8
PLAYER_COLOR = GREEN

# Configurações do Projétil
PROJECTILE_WIDTH = 5
PROJECTILE_HEIGHT = 15
PROJECTILE_SPEED = -10
PROJECTILE_COLOR = YELLOW

# Configurações do Asteroide
ASTEROID_WIDTH = 40
ASTEROID_HEIGHT = 40
ASTEROID_SPEED_MIN = 2
ASTEROID_SPEED_MAX = 5
ASTEROID_COLOR = RED
SPAWN_RATE = 100 # Em frames (começa mais lento e aumenta com os pontos)
