import pygame
import sys
from settings import *
from player import Player
from asteroid import Asteroid

# Inicialização do Pygame
pygame.init()
pygame.display.set_caption("Atari Space Shooter")
screen = pygame.display.set_mode((WIDTH, HEIGHT))
clock = pygame.time.Clock()
font = pygame.font.SysFont('arial', 36, bold=True)

def draw_text(surface, text, size, color, x, y):
    font_surface = font.render(text, True, color)
    text_rect = font_surface.get_rect()
    # Utilizando midtop para o texto ficar centralizado no X que passarmos
    if x == "left":
        text_rect.topleft = (10, y)
    else:
        text_rect.midtop = (x, y)
    surface.blit(font_surface, text_rect)

def show_game_over_screen(score):
    screen.fill(BLACK)
    draw_text(screen, "GAME OVER", 64, RED, WIDTH // 2, HEIGHT // 4)
    draw_text(screen, f"Pontuação Final: {score}", 36, WHITE, WIDTH // 2, HEIGHT // 2)
    draw_text(screen, "Pressione qualquer tecla para jogar novamente", 24, WHITE, WIDTH // 2, HEIGHT * 3 / 4)
    pygame.display.flip()
    
    waiting = True
    while waiting:
        clock.tick(FPS)
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                pygame.quit()
                sys.exit()
            if event.type == pygame.KEYUP:
                waiting = False

def run_game():
    score = 0
    running = True
    
    # Grupos de Sprites
    all_sprites = pygame.sprite.Group()
    asteroids = pygame.sprite.Group()
    projectiles = pygame.sprite.Group()
    
    # Cria o jogador
    player = Player(WIDTH // 2, HEIGHT - 20)
    all_sprites.add(player)
    
    frame_count = 0
    
    while running:
        clock.tick(FPS)
        
        # Processamento de Eventos
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                pygame.quit()
                sys.exit()
            if event.type == pygame.KEYDOWN:
                if event.key == pygame.K_SPACE:
                    player.shoot(all_sprites, projectiles)
                    
        # Cálculo da dificuldade baseado na pontuação
        # A cada 50 pontos, aumentamos a dificuldade
        level = score // 50
        
        # Diminui o tempo entre os spawns (com limite mínimo de 20 frames)
        current_spawn_rate = max(20, SPAWN_RATE - (level * 8))
        
        # Aumenta a velocidade dos asteroides em 15% a cada nível
        speed_multiplier = 1.0 + (level * 0.15)

        # Lógica de Spawn de Asteroides
        frame_count += 1
        if frame_count >= current_spawn_rate:
            frame_count = 0
            asteroid = Asteroid(speed_multiplier)
            all_sprites.add(asteroid)
            asteroids.add(asteroid)
            
        # Atualização dos sprites
        all_sprites.update()
        
        # Colisão: Projétil x Asteroide
        # groupcollide(group1, group2, dokill1, dokill2)
        hits = pygame.sprite.groupcollide(asteroids, projectiles, True, True)
        for hit in hits:
            score += 10 # Aumenta a pontuação
            
        # Colisão: Asteroide x Jogador
        player_hits = pygame.sprite.spritecollide(player, asteroids, False)
        if player_hits:
            running = False # Fim de jogo
            
        # Verifica se algum asteroide chegou ao fundo da tela
        for asteroid in asteroids:
            if asteroid.rect.top > HEIGHT:
                running = False # Fim de jogo
                
        # Renderização (Desenho)
        screen.fill(BLACK)
        all_sprites.draw(screen)
        
        # Mostra a pontuação no canto superior esquerdo (como solicitado)
        draw_text(screen, f"Score: {score}", 30, WHITE, "left", 10)
        
        pygame.display.flip()

    # Mostra a tela de game over
    show_game_over_screen(score)

# Loop principal do aplicativo
if __name__ == "__main__":
    while True:
        run_game()
