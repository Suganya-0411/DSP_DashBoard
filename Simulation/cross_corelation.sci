clc;
clear;

n = -10:10;
x = sin(0.5 * %pi * n);
z = sin(0.5 * %pi * (n-3));

y = xcorr(x, z);

scf(0);
subplot(3,1,1);
plot2d3(n, x);
title("Signal x");
xlabel("n");
ylabel("Amplitude");
xgrid();

subplot(3,1,2);
plot2d3(n, z);
title("Signal z (Delayed)");
xlabel("n");
ylabel("Amplitude");
xgrid();

subplot(3,1,3);
lags = -(length(x)-1):(length(x)-1);
plot2d3(lags, y);
title("Cross Correlation Output");
xlabel("Lag");
ylabel("Amplitude");
xgrid();

xs2png(0, "cross_result.png");
