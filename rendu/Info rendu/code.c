#include <Arduino.h>

const int capteurPin = A0;

void setup() {
  Serial.begin(9600);
  delay(2000); // Laisse le temps au port série de s'initialiser
}

void loop() {
  int valeurBrute = analogRead(capteurPin);
  float tension = valeurBrute * (5.0 / 1023.0);
  float temperatureC = (tension - 0.5) / 0.01;

  Serial.print("Tension : ");
  Serial.print(tension);
  Serial.print(" V  |  Température : ");
  Serial.print(temperatureC);
  Serial.println(" °C");

  delay(1000);
}