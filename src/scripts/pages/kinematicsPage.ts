// kinematicsPage.ts
// ======================================================
// Module for Kinematics Page
// ======================================================

import { CartesianPlane } from '../core/CartesianPlane.ts';
import { EuclideanSpace } from '../core/EuclideanSpace.ts';
import {
    ensureSharedMarkerDefs,
    generateFunctionPoints2D,
    generateFunctionPoints3D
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
    // svg2_4_1 — Trajectory r(t), displacement vector Δr and arc length Δs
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
    
        // Define time interval for the trajectory and displacement vector   
        const t0 = 0;
        const tf = 10;
        const t1 = 1;
        const t2 = 6;

        // Number of points to generate along the trajectory and displacement vector
        const numberOfPoints = 20;

        // Generate points along the trajectory
        const points = generateFunctionPoints3D(r, t0, tf, numberOfPoints);

        // Generate points along Δs
        const arcPoints = generateFunctionPoints3D(r, t1, t2, numberOfPoints);

        // Draw the trajectory
        space.drawPath(points, "green");

        // Draw and label Δs
        space.drawPath(arcPoints, "orange");
        space.drawMath(r((t1 + t2) / 2), "\\Delta s", { color: "orange", dx: 8, dy: -12 });
    
        // Displacement vector Δr = r(t2) - r(t1)
        const deltar = math.subtract(r(t2), r(t1));
    
        // Draw the position vectors and Δr
        space.drawVectorB([0, 0, 0], r(t1), "\\vec{r}(t_1)",
            { strokeColor: "blue" },
            {scale: 1, color: "blue", dx: -40, dy: -22 });
        space.drawVectorB([0, 0, 0], r(t2), "\\vec{r}(t_2)",
            { strokeColor: "blue" },
            { scale: 1, color: "blue", dx: -28, dy: -22 });
        space.drawVectorB(r(t1), deltar, "\\Delta \\vec{r}",
            { strokeColor: "green" }, 
            { scale: 1, color: "green", dx: -22, dy: 2 });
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
        const points: Point2D[] = generateFunctionPoints2D(f, 1, 8, 20);

        // Generate points along Δs
        const arcPoints = generateFunctionPoints2D(f, 3, 7, 15);
    
        // Key positions and velocities
        const r1: Point2D = [3, f(3)];
        const r2: Point2D = [7, f(7)];
        const v1: Point2D = [1, df(3)];
        const v2: Point2D = [1, df(7)];
        const deltar: Point2D = math.subtract(r2, r1);

        // Draw trajectory
        plane.drawPath(points, "green");
    
        // Draw vectors r1, r2, Δr, v1, v2
        plane.drawVectorB([0, 0], r1, "\\vec{r}(t_1)", 
            { strokeColor: "blue" },
            { scale: 1, color: "blue", dx: -30, dy: -22 });
        plane.drawVectorB([0, 0], r2, "\\vec{r}(t_2)", { strokeColor: "blue" }, 
            { scale: 1, color: "blue", dx: -20, dy: -22 });
        plane.drawVectorB(r1, deltar, "\\Delta \\vec{r}", 
            { strokeColor: "green", strokeWidth: 2 }, 
            { scale: 1.2, color: "green", dx: -22, dy: 2 });
        plane.drawVectorB(r1, v1, "\\vec{v}(t_1)", 
            { strokeColor: "brown", strokeWidth: 2 }, 
            { scale: 1, color: "brown", dx: -20, dy: -25 });
        plane.drawVectorB(r2, v2, "\\vec{v}(t_2)", 
            { strokeColor: "brown", strokeWidth: 2 }, 
            { scale: 1, color: "brown", dx: -35, dy: -2 });

        // Draw and label arc length Δs
        plane.drawPath(arcPoints, "orange");
        plane.drawMath(arcPoints[Math.floor(arcPoints.length / 2)], "\\Delta s", { color: "orange", dx: 8, dy: -12 });
    },

    // ==============================================================================
    // svg2.6.1 — Velocity change in a time interval
    // ==============================================================================
    "svg2_6_1": (svg: SVGElement) =>  {
        
        // Configure SVG
        svg.setAttribute("viewBox", "0 0 400 400");
        svg.setAttribute("width", "400");
        svg.setAttribute("height", "400");

        // Create Cartesian plane
        const xMin = 0, xMax = 10, yMin = 2, yMax = 9.1;
        const plane = new CartesianPlane(svg, xMin, xMax, yMin, yMax, 40);

        // Function defining the trajectory: y = 5 + x - x²/15
        function f(x: number): number {
            return 5 + x - (x * x) / 15;
        }

        // Derivative: dy/dx = 1 - 2x/15
        function df(x: number): number {
            return 1 - 2 * x / 15;
        }

        // Generate points along the curve
        const points: Point2D[] = generateFunctionPoints2D(f, 1, 8, 20);
        plane.drawPath(points, "green");

        // Reference center for drawing r1 and r2
        const center: Point2D = [4.4, 2.5];

        const r1: Point2D = [3, f(3)];
        const r2: Point2D = [6, f(6)];
        const v1: Point2D = [1, df(3)];
        const v2: Point2D = [2, 2 * df(6)];

        // Draw r1 and r2 from the center
        plane.drawVector(center, math.subtract(r1, center), "r₁", { strokeColor: "blue" }, { corner: "righttop" });
        plane.drawVector(center, math.subtract(r2, center), "r₂", { strokeColor: "blue" });

        // Draw velocities
        plane.drawVector(r1, v1, "v₁", { strokeColor: "brown" });
        plane.drawVector(r1, v2, "v₂", { strokeColor: "brown" }, { corner: "righttop" });
        plane.drawVector(r2, v2, "v₂", { strokeColor: "brown" }, { corner: "righttop" });

        // Velocity variation Δv
        const deltav: Point2D = math.subtract(v2, v1);
        plane.drawVector(math.add(r1, v1), deltav, "Δv", { strokeColor: "green" }, { corner: "leftbottom" });        
    },

    // ==============================================================================
    // svg2_6_2 — Decomposition of the velocity increment into tangential and normal components
    // ==============================================================================
    "svg2_6_2": (svg: SVGElement) => {

        const plane = new CartesianPlane(svg, 0, 8, 3.5, 8.5, 48);
        const trajectoryY = (x: number) => 6.6 - ((x - 3) ** 2) / 15;
        const trajectory = generateFunctionPoints2D(trajectoryY, 0.8, 7.5, 30);
        const point: Point2D = [3, trajectoryY(3)];
        const tangentialIncrement: Point2D = [2.6, 0];
        const normalIncrement: Point2D = [0, -1.8];
        const componentTip: Point2D = math.add(point, tangentialIncrement) as Point2D;
        const normalTip: Point2D = math.add(point, normalIncrement) as Point2D;
        const incrementTip: Point2D = math.add(componentTip, normalIncrement) as Point2D;

        plane.drawSegment([1.2, point[1]], [4.8, point[1]], { strokeColor: "gray", strokeDasharray: "5,5" });
        plane.drawSegment([point[0], 4.1], [point[0], 8.2], { strokeColor: "gray", strokeDasharray: "5,5" });
        plane.drawPath(trajectory, "green");
        plane.drawPoint(point, "green");

        plane.drawSegment(componentTip, incrementTip, { strokeColor: "gray", strokeDasharray: "5,5" });
        plane.drawSegment(normalTip, incrementTip, { strokeColor: "gray", strokeDasharray: "5,5" });
        plane.drawVectorB(point, tangentialIncrement, "",
            { strokeColor: "blue", strokeWidth: 2 });
        plane.drawVectorB(point, normalIncrement, "",
            { strokeColor: "orange", strokeWidth: 2 });
        plane.drawVectorB(point, math.subtract(incrementTip, point) as Point2D, "",
            { strokeColor: "purple", strokeWidth: 2 });

        plane.drawMath([4.3, 7.05], "\\Delta \\vec{v}_{\\tau}", { color: "blue", scale: 1.1 });
        plane.drawMath([2.1, 5.7], "\\Delta \\vec{v}_{\\eta}", { color: "orange", scale: 1.1 });
        plane.drawMath([4, 5.2], "\\Delta \\vec{v}", { color: "purple", scale: 1.1 });
        plane.drawMath([1.3, 7.05], "\\hat{\\tau}", { color: "gray", scale: 1.1 });
        plane.drawMath([3.25, 8.2], "\\hat{\\eta}", { color: "gray", scale: 1.1 });
    },

    // ==============================================================================
    // svg2_7_1 — Uniform rectilinear motion in 3D, cartesian coordinates, displacement vector Δr and velocity vector v
    // ==============================================================================
    "svg2_7_1": (svg: SVGElement) => {
    
        // Configure SVG
        svg.setAttribute("viewBox", "0 0 400 400");
        svg.setAttribute("width", "400");
        svg.setAttribute("height", "400");
    
        // Create Euclidean space
        const space = new EuclideanSpace(svg, [0, 0, 0], 10);
        space.drawAxes();
    
        // Parametric motion: r(t) = r0 + v t
        function r(t: number): Point3D {
            const r0: Point3D = [-5, -5, 10];
            const v: Point3D = [2, 5, -0.3];
            return [
                r0[0] + v[0] * t,
                r0[1] + v[1] * t,
                r0[2] + v[2] * t
            ];
        }
    
        // Generate points along the trajectory
        const numberOfPoints: number = 10;
        const t0: number = 0, tf: number = 7;
        const step: number = (tf - t0) / (numberOfPoints - 1);
    
        const points: Point3D[] = [];
        for (let i: number = 0; i < numberOfPoints; i++) {
            points.push(r(t0 + i * step));
        }
    
        // Displacement Δr = r(5) - r(3)
        const r5: Point3D = r(5);
        const r3: Point3D = r(3);
        const deltar: Point3D = [
            r5[0] - r3[0],
            r5[1] - r3[1],
            r5[2] - r3[2]
        ];

        // Draw trajectory
        space.drawPath(points, "green");
    
        // Draw r(t₀), velocity vector, r(t₁), r(t₂), and Δr
        space.drawVectorB([0, 0, 0], r(0), "\\vec{r}(t_0)", 
            { strokeColor: "blue" }, 
            { scale: 1.2, dx: -43, dy: -22 });
        space.drawVectorB(r(0), [2, 5, -0.3], "\\vec{v}", 
            { strokeColor: "blue" }, 
            { scale: 1.4, dx: -2, dy: -25 });
        space.drawVectorB([0, 0, 0], r(3), "\\vec{r}(t_1)", 
            { strokeColor: "orange" }, 
            { scale: 1.1, dx: -25, dy: -32 });
        space.drawVectorB([0, 0, 0], r(5), "\\vec{r}(t_2)", 
            { strokeColor: "orange" }, 
            { scale: 1.1, dx: 0, dy: -32 });
    
        space.drawVectorB(r(3), deltar, "\\Delta \\vec{r}", 
            { strokeColor: "orange" }, 
            { scale: 1.1, dx: 0, dy: -18 });
    
        
    },
    // ==============================================================================
    // svg2_7_2 — Uniform rectilinear motion in 3D, parametric coordinates, arc length Δs and celeriry v.
    // ==============================================================================
    "svg2_7_2": (svg: SVGElement) => {
    
        // Configure SVG
        svg.setAttribute("viewBox", "0 0 400 400");
        svg.setAttribute("width", "400");
        svg.setAttribute("height", "400");
    
        // Create Euclidean space
        const space = new EuclideanSpace(svg, [0, 0, 0], 10);
        space.drawAxes();
    
        // Parametric motion: r(t) = r0 + v t
        function r(t: number): Point3D {
            const r0: Point3D = [-5, -5, 10];
            const v: Point3D = [2, 5, -0.3];
            return [
                r0[0] + v[0] * t,
                r0[1] + v[1] * t,
                r0[2] + v[2] * t
            ];
        }
    
        // Generate points along the trajectory
        const numberOfPoints: number = 10;
        const t0: number = 0, tf: number = 7;
        const step: number = (tf - t0) / (numberOfPoints - 1);
    
        const points: Point3D[] = [];
        for (let i: number = 0; i < numberOfPoints; i++) {
            points.push(r(t0 + i * step));
        }
    
        // Midpoint for labeling Δs
        const r0: Point3D = r(0);
        const r3: Point3D = r(3);
        const midpoint: Point3D = [
            (r0[0] + r3[0]) / 2,
            (r0[1] + r3[1]) / 2,
            (r0[2] + r3[2]) / 2
        ];

        // Draw trajectory
        space.drawPath(points, "green");
    
        // Draw r₀=rho(s₀)
        space.drawVectorB([0, 0, 0], r0, "\\vec{r}(t_0)=\\vec{\\rho}(s_0)", 
            { strokeColor: "blue" }, 
            { scale: 1, dx: -93, dy: -22 });
            
        // Draw r(t₁)=rho(s₁)
        space.drawVectorB([0, 0, 0], r3, "\\vec{r}(t_1)=\\vec{\\rho}(s_1)", 
            { strokeColor: "orange" }, 
            { scale: 1.1, dx: 0, dy: 2 });

        // Draw and label s(t1) = s₀ + v*t₁
        space.drawSegment(r0, r3, 
            { strokeColor: "orange" });
        space.drawMath(midpoint, "s(t_1)=s_0+v t_1", { color: "orange", scale: 1.2, dx: 0, dy: -17 }); 

        // Draw velocity vector v*tau
        space.drawVectorB(r0, [2, 5, -0.3], "\\vec{v}=v\\hat{\\tau}", 
            { strokeColor: "blue" }, 
            { scale: 1.4, dx: -2, dy: -25 });      
    },

    // ==============================================================================
    // svg2_7_3 — s-t graph for uniform rectilinear motion
    // ==============================================================================
    "svg2_7_3": (svg: SVGElement) => {

        // Configure SVG
        svg.setAttribute("viewBox", "0 0 280 420");
        svg.setAttribute("width", "280");
        svg.setAttribute("height", "420");

        // Create the s-t Cartesian plane
        const plane = new CartesianPlane(svg, -1, 7, -1, 11, 35);
        plane.drawAxes("\\text{s}", "\\text{t}", "O");

        const s0: number = 2;
        const v: number = 1.2;
        const t1: number = 5;
        const s1: number = s0 + v * t1;

        const initialPoint: Point2D = [0, s0];
        const finalPoint: Point2D = [t1, s1];
        const graphPoints: Point2D[] = generateFunctionPoints2D(
            (t: number) => s0 + v * t, 0, t1, 30);

        // Draw s(t) = s₀ + vt
        plane.drawPath(graphPoints, "orange");
        plane.drawPoint(initialPoint, "orange");
        plane.drawPoint(finalPoint, "orange");

        // Mark t₀, t₁, s₀ and s(t₁)
        plane.drawSegment(initialPoint, [0, 0],
            { strokeColor: "gray", strokeDasharray: "5,5" });
        plane.drawSegment(finalPoint, [t1, 0],
            { strokeColor: "gray", strokeDasharray: "5,5" });
        plane.drawSegment([0, s1], finalPoint,
            { strokeColor: "gray", strokeDasharray: "5,5" });

        plane.drawMath([-0.15, s0], "s_0",
            { color: "orange", scale: 1.1, dx: -28, dy: -5 });
        plane.drawMath([t1, s1], "s(t_1)=s_0+vt_1",
            { color: "orange", scale: 1.1, dx: -58, dy: -25 });
        plane.drawMath([t1, -0.1], "t_1",
            { color: "brown", scale: 1.1, dx: 0, dy: 8 });

        // Show the constant slope Δs/Δt = v
        const basePoint: Point2D = [0, s0];
        const incrementPoint: Point2D = [t1, s0];
        plane.drawSegment(basePoint, incrementPoint,
            { strokeColor: "blue" });
        plane.drawSegment(incrementPoint, finalPoint,
            { strokeColor: "blue" });
        plane.drawAngle(initialPoint, [1, 0], [t1, s1 - s0], 1.2, "\\alpha", 
            { strokeColor: "green" }, 
            { color: "green", scale: 1.2, dx: -10, dy: -5 });
        plane.drawMath([t1 / 2, s0], "\\Delta t",
            { color: "blue", scale: 1.1, dx: 0, dy: 10 });
        plane.drawMath([t1, (s0 + s1) / 2], "\\Delta s",
            { color: "blue", scale: 1.1, dx: 8, dy: 0 });
        plane.drawMath([t1 - 1.5, s0 + 1.2], "\\displaystyle \\Delta v=\\frac{\\Delta s}{\\Delta t}",
            { color: "blue", scale: 1.15, dx: -40, dy: -30 });
    },

    // ==========================================================================
    // svg2_7_4 — s-t graph for uniformly accelerated rectilinear motion
    // ==========================================================================
    "svg2_7_4": (svg: SVGElement) => {
        const plane = new CartesianPlane(svg, -2, 7, -1, 11, 35);
        plane.drawAxes("\\text{s}", "\\text{t}", "O");

        const s0 = 1.5;
        const v0 = 0.35;
        const acceleration = 0.2;
        // The instantaneous velocity is the derivative of the MRUA position function.
        const positionAt = (t: number): number =>
            s0 + v0 * t + 0.5 * acceleration * t * t;
        const velocityAt = (t: number): number => v0 + acceleration * t;

        const t1 = 4;
        const s1 = positionAt(t1);
        const point: Point2D = [t1, s1];
        // Use the derivative at t1 to define the tangent line through P(t1, s1).
        const tangentStartTime = 2;
        const tangentEndTime = 6.4;
        const tangentStart: Point2D = [
            tangentStartTime,
            s1 + velocityAt(t1) * (tangentStartTime - t1)
        ];
        const tangentEnd: Point2D = [
            tangentEndTime,
            s1 + velocityAt(t1) * (tangentEndTime - t1)
        ];
        const graphPoints: Point2D[] = generateFunctionPoints2D(positionAt, 0, 6, 40);

        // Plot the trajectory, coordinate projections, tangent, and horizontal reference.
        plane.drawPath(graphPoints, "orange");
        plane.drawSegment(point, [t1, 0],
            { strokeColor: "gray", strokeDasharray: "5,5", strokeWidth: 1 });
        plane.drawSegment(point, [0, s1],
            { strokeColor: "gray", strokeDasharray: "5,5", strokeWidth: 1 });
        plane.drawSegment(tangentStart, tangentEnd,
            { strokeColor: "green", strokeWidth: 2 });
        plane.drawSegment(point, [6.5, s1],
            { strokeColor: "gray", strokeWidth: 1.5 });

        // Show the point coordinates and the angle whose tangent gives the local slope.
        plane.drawPoint(point, "orange");
        plane.drawMath(point, "P(t_1,s(t_1))",
            { color: "orange", scale: 1.1, dx: 8, dy: 17 });
        plane.drawMath([t1, -0.1], "t_1",
            { color: "orange", scale: 1.1, dx: -10, dy: 2 });
        plane.drawMath([-0.15, s1], "s(t_1)",
            { color: "orange", scale: 1.1, dx: -38, dy: -9 });

        plane.drawAngle(point, [1, 0], [1, velocityAt(t1)], 0.8, "\\theta (t_1)",
            { strokeColor: "green" },
            { color: "green", scale: 1.2, dx: -5, dy: -10 });
    }
};