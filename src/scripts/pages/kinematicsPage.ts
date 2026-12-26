// kinematicsPage.ts
// ======================================================
// Module for Kinematics Page
// ======================================================

import { CartesianPlane } from '../core/CartesianPlane.ts';
import { EuclideanSpace } from '../core/EuclideanSpace.ts';
import {
    ensureSharedMarkerDefs,
    generateFunctionPoints
} from '../core/SVGDrawing.js';
import * as math from 'mathjs';
import type { Point2D, Point3D } from '../core/types.ts';

export const kinematicsDrawings = {
// ==============================================================================
// svg2_2_1 — Point P(x(t), y(t), z(t)) and its path
// ==============================================================================
    "svg2_2_1": (svg: SVGElement) => {
        // Configure SVG
        svg.setAttribute("viewBox", "0 0 400 400");
        svg.setAttribute("width", "400");
        svg.setAttribute("height", "400");

        // Create Euclidean space
        const space = new EuclideanSpace(svg, [0, 0, 0], 10);
        space.drawAxes();

        // Coordinates of point P and its projections
        const P: Point3D = [6, 9, 15];
        const x: Point3D = [6, 0, 0];
        const y: Point3D = [0, 9, 0];
        const z: Point3D = [0, 0, 15];

        // Draw point P
        space.drawPoint(P, "green");

        // Dashed projection lines
        space.drawSegment(x, [6, 9, 0], { strokeColor: "green", strokeDasharray: "5,5" });
        space.drawSegment([6, 9, 0], P, { strokeColor: "green", strokeDasharray: "5,5" });
        space.drawSegment(y, [6, 9, 0], { strokeColor: "green", strokeDasharray: "5,5" });

        // Labels
        space.drawLabel([6, -0.1, 0], "x", { fill: "green", fontSize: 20 });
        space.drawLabel([0, 9.1, 0.1], "y", { fill: "green", fontSize: 20, corner: "leftbottom" });
        space.drawLabel([0, -0.1, 15], "z", { fill: "green", fontSize: 20 });
        space.drawLabel([6, 10, 16], "P(x(t), y(t), z(t))", { fill: "green", corner: "lefttop" });

        // Draw vectors r(t), xi, yj, zk
        space.drawVector([0, 0, 0], P, "r(t)", { strokeColor: "blue" });
        space.drawVector([0, 0, 0], x, "x", { strokeColor: "blue" });
        space.drawVector([0, 0, 0], y, "y", { strokeColor: "blue" });
        space.drawVector([0, 0, 0], z, "z", { strokeColor: "blue" });

        // Path of motion
        const Points: Point3D[] = [
            [-1, -1, 8],
            [6, 9, 15],
            [5, 28, 18],
            [20, 25, 12]
        ];

        space.drawSmoothPath(Points, "green");
    },

    // ==============================================================================
    // svg2_4_1 — Trajectory r(t) and displacement vector Δr
    // ==============================================================================
    "svg2_4_1": (svg: SVGElement) => {
        // Configure SVG
        svg.setAttribute("viewBox", "0 0 400 400");
        svg.setAttribute("width", "400");
        svg.setAttribute("height", "400");
    
        // Create Euclidean space
        const space = new EuclideanSpace(svg, [0, 0, 0], 10);
        space.drawAxes();
    
        // Parametric trajectory r(t)
        function r(t: number): Point3D {
            const x = 4 - t / 10;
            const y = t * 2;
            const z = 20 - (t * t) / 5;
            return [x, y, z];
        }
    
        // Generate points along the trajectory
        const numberOfPoints = 20;
        const t0 = 0;
        const tf = 10;
        const step = (tf - t0) / (numberOfPoints - 1);
    
        const points: Point3D[] = [];
        for (let i = 0; i < numberOfPoints; i++) {
            const t = t0 + i * step;
            points.push(r(t));
        }
    
        // Displacement vector Δr = r(6) - r(1)
        const deltar = math.subtract(r(6), r(1));
    
        // Draw r(1), r(6), and Δr
        space.drawVectorB([0, 0, 0], r(1), "\\vec{r_1}", 
            { strokeColor: "blue" },
            {scale: 1.2, color: "blue", dx: -20, dy: -22 });
        space.drawVectorB([0, 0, 0], r(6), "\\vec{r_2}", 
            { strokeColor: "blue" },
            { scale: 1.2, color: "blue", dx: -20, dy: -22 });
        space.drawVectorB(r(1), deltar, "\\Delta \\vec{r}", 
            { strokeColor: "green" }, 
            { scale: 1.2, color: "green", dx: -22, dy: 2 });
    
        // Draw the trajectory
        space.drawPath(points, "green");
    },

    // ==============================================================================
    // svg2_5_1 — 2D trajectory, displacement vector and velocity vectors
    // ==============================================================================
    "svg2_5_1": (svg: SVGElement) =>  {
        // Configure SVG
        svg.setAttribute("viewBox", "0 0 400 400");
        svg.setAttribute("width", "400");
        svg.setAttribute("height", "400");
    
        // Create Cartesian plane
        const plane = new CartesianPlane(svg, 0, 8, 0, 5, 30);
    
        // Function defining the trajectory: y = 5 - x²/15
        function f(x: number): number {
            return 5 - (x * x) / 15;
        }
    
        // Derivative: dy/dx = -2x/15
        function df(x: number): number {
            return -2 * x / 15;
        }
    
        // Generate points along the curve
        const points: Point2D[] = generateFunctionPoints(f, 1, 8, 20);
    
        // Key positions and velocities
        const r1: Point2D = [3, f(3)];
        const r2: Point2D = [7, f(7)];
        const v1: Point2D = [1, df(3)];
        const v2: Point2D = [1, df(7)];
        const deltar: Point2D = math.subtract(r2, r1);
    
        // Draw vectors r1, r2, Δr, v1, v2
        plane.drawVectorB([0, 0], r1, "\\vec{r_1}", 
            { strokeColor: "blue" },
            { scale: 1.2, color: "blue", dx: -20, dy: -22 });
        plane.drawVectorB([0, 0], r2, "\\vec{r_2}", { strokeColor: "blue" }, 
            { scale: 1.2, color: "blue", dx: -20, dy: -22 });
        plane.drawVectorB(r1, deltar, "\\Delta \\vec{r}", 
            { strokeColor: "green", strokeWidth: 2 }, 
            { scale: 1.2, color: "green", dx: -22, dy: 2 });
        plane.drawVectorB(r1, v1, "\\vec{v_1}", 
            { strokeColor: "brown", strokeWidth: 2 }, 
            { scale: 1.2, color: "brown", dx: -20, dy: -25 });
        plane.drawVectorB(r2, v2, "\\vec{v_2}", 
            { strokeColor: "brown", strokeWidth: 2 }, 
            { scale: 1.2, color: "brown", dx: -5, dy: -22 });
        // Draw trajectory
        plane.drawPath(points, "green");
    }
};