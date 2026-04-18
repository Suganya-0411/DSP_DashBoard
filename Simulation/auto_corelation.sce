clc;
clear;

n = -10:10;
x = sin(0.5 * %pi * n);

y = xcorr(x, x);

scf(0);
subplot(2,1,1);
plot2d3(n, x);
title("Input Signal - Autocorrelation");
xlabel("n");
ylabel("Amplitude");
xgrid();

subplot(2,1,2);
lags = -(length(x)-1):(length(x)-1);
plot2d3(lags, y);
title("Autocorrelation Output");
xlabel("Lag");
ylabel("Amplitude");
xgrid();

xs2png(0, "auto_result.png");
