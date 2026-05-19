import pygame
from settings import *

class Projectile(pygame.sprite.Sprite):
    def __init__(self, x, y):
        super().__init__()
        self.image = pygame.Surface((PROJECTILE_WIDTH, PROJECTILE_HEIGHT))
        self.image.fill(PROJECTILE_COLOR)
        self.rect = self.image.get_rect()
        self.rect.centerbottom = (x, y)

    def update(self):
        # Move o projétil para cima
        self.rect.y += PROJECTILE_SPEED
        
        # Se passar do topo da tela, destrói para liberar memória
        if self.rect.bottom < 0:
            self.kill()
