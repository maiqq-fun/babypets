#!/bin/bash
# 逗貓樂園的聲音：從遊戲複製適合的，剪掉前後空白、壓低音量（iPad 不能用程式調音樂音量，所以先壓在檔案裡）
cd "$(dirname "$0")/../.."
s(){ ffmpeg -v error -y -ss $3 -t $4 -i assets/sfx/sfx_$1.mp3 -af "volume=$5,afade=t=out:st=0$(echo "$4-0.08"|bc):d=0.08" -ac 1 -b:a 80k cat/snd/$2.mp3; }
s pop pop 0.09 0.25 1.0;   s bonus win 0 0.55 0.45;  s tap tie 0.01 0.15 0.22;  s boing boing 0.02 0.4 0.4
s roll yarn 0.02 0.8 0.16; s sweep ribbon 0.09 0.3 0.35; s sqz mouse 0 0.8 0.3;  s plup fish 0.06 0.65 0.6
s pour splash 0 0.9 1.0;   s levelup end 0.01 0.7 0.7; s purr purr 0.02 4.4 1.3
m(){ ffmpeg -v error -y -i assets/bgm/$1.mp3 -af "volume=$3" -ac 2 -ar 44100 -b:a 72k cat/snd/$2.mp3; }
m bgm_n1 bgm_menu 0.35 & m bgm_n2 bgm_play 0.22 & wait
