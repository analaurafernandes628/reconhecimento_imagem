import pygame
import random
from settings import *

class Asteroid(pygame.sprite.Sprite):
    def __init__(self, speed_multiplier=1.0):
        super().__init__()
        self.image = pygame.Surface((ASTEROID_WIDTH, ASTEROID_HEIGHT))
        self.image.fill(ASTEROID_COLOR)
        self.rect = self.image.get_rect()
        
        # Surge em uma posição aleatória no topo, fora da tela
        self.rect.x = random.randrange(0, WIDTH - ASTEROID_WIDTH)
        self.rect.y = random.randrange(-100, -40)
        
        # Velocidade baseada na dificuldade progressiva
        base_speed = random.randrange(ASTEROID_SPEED_MIN, ASTEROID_SPEED_MAX + 1)
        self.speed_y = max(1, int(base_speed * speed_multiplier))

    def update(self):
        self.rect.y += self.speed_y
