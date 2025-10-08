"use client";

import { useState, ChangeEvent } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface BmiResult {
    bmi: string;
    category: string;
}

export default function BmiCalculator() {
    const [height, setHeight] = useState<string>("");
    const [weight, setWeight] = useState<string>("");
    const [result, setResult] = useState<BmiResult | null>(null);
    const [error, setError] = useState<string>("");

    const handleHeightChange = (e: ChangeEvent<HTMLInputElement>): void => {
        setHeight(e.target.value);
    };

    const handleWeightChange = (e: ChangeEvent<HTMLInputElement>): void => {
        setWeight(e.target.value);
    };

    const calculateBmi = (): void => {
        if (!height || !weight) {
            setError("Please enter both height and weight.");
            return;
        };

        const heightValue = parseFloat(height);
        const weightInKg = parseFloat(weight);

        if (heightValue <= 0 || weightInKg <= 0) {
            setError("Values must be positive.");
            return;
        }

        const feet = Math.floor(heightValue);
        const inches = (heightValue - feet) * 10;
        const totalInches = feet * 12 + inches;

        const heightInMeters = totalInches * 0.0254;

        const bmiValue = weightInKg / (heightInMeters * heightInMeters);
        let category = "";

        if (bmiValue < 18.5) category = "Underweight";
        else if (bmiValue < 25) category = "Normal";
        else if (bmiValue < 30) category = "Overweight";
        else category = "Obese";

        setResult({ bmi: bmiValue.toFixed(1), category });
        setError("");
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-rose-400 via-orange-300 to-amber-200 ">
            <Card className="w-full max-w-md shadow-2xl rounded-2xl bg-white/90 backdrop-blur-md">
                <CardHeader>
                    <CardTitle className="text-3xl font-bold text-center text-gray-800">
                        BMI Calculator
                    </CardTitle>
                    <CardDescription className="text-center text-gray-600">
                        Enter your height (e.g. 5 feet 3 inches (5.3)) and weight to calculate your BMI
                    </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                    <div className="grid gap-2">
                        <Label htmlFor="height">Height (ft.in)</Label>
                        <Input id="height" type="number" placeholder="Enter height" value={height} onChange={handleHeightChange}/>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="weight">Weight (kg)</Label>
                        <Input id="weight" type="number" placeholder="Enter weight" value={weight} onChange={handleWeightChange}/>
                    </div>

                    <Button onClick={calculateBmi}
                        className="w-full bg-rose-500 hover:bg-rose-600 text-white font-semibold rounded-full"
                    >
                        Calculate
                    </Button>

                    {error && (
                        <div className="text-center text-red-500 font-medium">{error}</div>
                    )}

                    {result && (
                        <div className="text-center space-y-2 mt-4">
                            <div className="text-4xl font-extrabold text-gray-800">{result.bmi}</div>
                            <div className="text-lg text-gray-600">{result.category}</div>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}