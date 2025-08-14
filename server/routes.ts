import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { syncRoutes } from "./routes/sync";
import express, { type Request, type Response, type NextFunction } from "express";

// Assuming you have a router instance available or create one
const router = express.Router();

export async function registerRoutes(app: Express): Promise<Server> {
  // Dashboard summary route
  app.get("/api/dashboard/summary", async (req, res) => {
    try {
      const specialists = await storage.getSpecialists();
      const metrics = await storage.getMonthlyMetrics(2025);

      // Calculate summary statistics
      const totalRevenue = metrics.reduce((sum, m) => sum + parseFloat(m.revenue || '0'), 0);
      const avgRevenue = totalRevenue / specialists.length;

      // Find top specialist by revenue
      const revenueBySpecialist = specialists.map(specialist => {
        const specialistMetrics = metrics.filter(m => m.specialistId === specialist.id);
        const specialistRevenue = specialistMetrics.reduce((sum, m) => sum + parseFloat(m.revenue || '0'), 0);
        return { specialist, revenue: specialistRevenue };
      });

      revenueBySpecialist.sort((a, b) => b.revenue - a.revenue);
      const topSpecialist = revenueBySpecialist[0];

      // Calculate averages
      const avgAttendanceRate = metrics.reduce((sum, m) => sum + parseFloat(m.attendanceRate || '0'), 0) / metrics.length;
      const totalNewCases = metrics.reduce((sum, m) => sum + (m.newCases || 0), 0);
      const totalConsultations = metrics.reduce((sum, m) => sum + (m.scheduledConsultations || 0), 0);

      const summary = {
        totalRevenue: Math.round(totalRevenue),
        avgRevenue: Math.round(avgRevenue),
        topSpecialist: {
          name: topSpecialist?.specialist.name || 'N/A',
          revenue: Math.round(topSpecialist?.revenue || 0)
        },
        avgAttendanceRate: Math.round(avgAttendanceRate * 10) / 10,
        totalNewCases,
        totalConsultations,
        specialistCount: specialists.length,
        monthlyData: {
          revenues: [] as number[],
          cases: [] as number[],
          attendanceRates: [] as number[]
        }
      };

      // Monthly data for charts
      for (let month = 1; month <= 8; month++) {
        const monthMetrics = metrics.filter(m => m.month === month);
        const monthRevenue = monthMetrics.reduce((sum, m) => sum + parseFloat(m.revenue || '0'), 0);
        const monthCases = monthMetrics.reduce((sum, m) => sum + (m.newCases || 0), 0);
        const monthAttendance = monthMetrics.length > 0 ? monthMetrics.reduce((sum, m) => sum + parseFloat(m.attendanceRate || '0'), 0) / monthMetrics.length : 0;

        summary.monthlyData.revenues.push(Math.round(monthRevenue));
        summary.monthlyData.cases.push(monthCases);
        summary.monthlyData.attendanceRates.push(Math.round(monthAttendance * 10) / 10);
      }

      res.json(summary);
    } catch (error) {
      console.error('Dashboard summary error:', error);
      res.status(500).json({ error: "Failed to fetch dashboard summary" });
    }
  });

  // Specialist comparison route
  app.get("/api/dashboard/specialist-comparison", async (req, res) => {
    try {
      const specialists = await storage.getSpecialists();
      const metrics = await storage.getMonthlyMetrics(2025);

      const comparison = specialists.map(specialist => {
        const specialistMetrics = metrics.filter(m => m.specialistId === specialist.id);

        const totalRevenue = specialistMetrics.reduce((sum, m) => sum + parseFloat(m.revenue || '0'), 0);
        const totalCases = specialistMetrics.reduce((sum, m) => sum + (m.newCases || 0), 0);
        const totalScheduledConsultations = specialistMetrics.reduce((sum, m) => sum + (m.scheduledConsultations || 0), 0);
        const totalCompletedConsultations = specialistMetrics.reduce((sum, m) => sum + (m.completedConsultations || 0), 0);
        const avgAttendance = specialistMetrics.length > 0 ? specialistMetrics.reduce((sum, m) => sum + parseFloat(m.attendanceRate || '0'), 0) / specialistMetrics.length : 0;
        const avgProspectQuality = specialistMetrics.length > 0 ? specialistMetrics.reduce((sum, m) => sum + parseFloat(m.prospectQualityRate || '0'), 0) / specialistMetrics.length : 0;

        // Calculate derived metrics from CSV
        const totalProspects = specialistMetrics.reduce((sum, m) => {
          const prospects = Math.round((parseFloat(m.prospectQualityRate || '0') / 100) * (m.completedConsultations || 0));
          return sum + prospects;
        }, 0);

        const totalInitialPayments = specialistMetrics.reduce((sum, m) => {
          // Estimate initial payments as 30% of total revenue
          const initialPayment = parseFloat(m.revenue || '0') * 0.3;
          return sum + initialPayment;
        }, 0);

        return {
          specialist,
          metrics: {
            totalRevenue: Math.round(totalRevenue),
            totalCases,
            totalScheduledConsultations,
            totalCompletedConsultations,
            totalProspects,
            totalInitialPayments: Math.round(totalInitialPayments),
            avgAttendance: Math.round(avgAttendance * 10) / 10,
            avgProspectQuality: Math.round(avgProspectQuality * 10) / 10,

            monthlyData: specialistMetrics.sort((a, b) => a.month - b.month).map(m => ({
              month: m.month,
              revenue: parseFloat(m.revenue || '0'),
              cases: m.newCases || 0,
              attendance: parseFloat(m.attendanceRate || '0'),
              scheduledConsultations: m.scheduledConsultations || 0,
              completedConsultations: m.completedConsultations || 0,
              prospects: Math.round((parseFloat(m.prospectQualityRate || '0') / 100) * (m.completedConsultations || 0)),
              initialPayment: Math.round(parseFloat(m.revenue || '0') * 0.3)
            }))
          }
        };
      });

      // Sort by total revenue
      comparison.sort((a, b) => b.metrics.totalRevenue - a.metrics.totalRevenue);

      res.json(comparison);
    } catch (error) {
      console.error('Specialist comparison error:', error);
      res.status(500).json({ error: "Failed to fetch specialist comparison" });
    }
  });

  // Specialists route
  app.get("/api/specialists", async (req, res) => {
    try {
      const specialists = await storage.getSpecialists();
      res.json(specialists);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch specialists" });
    }
  });

  // Get Excel data for raw data view
  app.get("/api/excel-data", async (req, res) => {
    try {
      // Using the same corrected data from storage.ts - 7 specialists only
      const excelData = [
        {"Mes":"Enero","Especialista":"Christina Perez","Consultas Programadas":48,"Asistencias":40,"% Asistencias":"83.33%","Buen Prospecto - No Contratado":15,"% Buen Prospecto":"37.50%","Nuevos Casos":20,"% Nuevos Casos":"50.00%","Pago Inicial":"$9,755.00","Ingresos":"$30,380.00"},
        {"Mes":"Enero","Especialista":"Dalyla Santos","Consultas Programadas":14,"Asistencias":13,"% Asistencias":"92.86%","Buen Prospecto - No Contratado":11,"% Buen Prospecto":"84.62%","Nuevos Casos":3,"% Nuevos Casos":"23.08%","Pago Inicial":"$3,500.00","Ingresos":"$11,500.00"},
        {"Mes":"Enero","Especialista":"Edward Huggins","Consultas Programadas":0,"Asistencias":0,"% Asistencias":"0.00%","Buen Prospecto - No Contratado":0,"% Buen Prospecto":"0.00%","Nuevos Casos":0,"% Nuevos Casos":"0.00%","Pago Inicial":"$0.00","Ingresos":"$0.00"},
        {"Mes":"Enero","Especialista":"Gonzalo Cahuata","Consultas Programadas":25,"Asistencias":24,"% Asistencias":"96.00%","Buen Prospecto - No Contratado":21,"% Buen Prospecto":"87.50%","Nuevos Casos":4,"% Nuevos Casos":"16.67%","Pago Inicial":"$8,220.00","Ingresos":"$15,220.00"},
        {"Mes":"Enero","Especialista":"Mateo Merchancano","Consultas Programadas":0,"Asistencias":0,"% Asistencias":"0.00%","Buen Prospecto - No Contratado":0,"% Buen Prospecto":"0.00%","Nuevos Casos":0,"% Nuevos Casos":"0.00%","Pago Inicial":"$0.00","Ingresos":"$0.00"},
        {"Mes":"Enero","Especialista":"Michael Areizaga","Consultas Programadas":13,"Asistencias":12,"% Asistencias":"92.31%","Buen Prospecto - No Contratado":7,"% Buen Prospecto":"58.33%","Nuevos Casos":3,"% Nuevos Casos":"25.00%","Pago Inicial":"$2,500.00","Ingresos":"$11,500.00"},
        
        {"Mes":"Febrero","Especialista":"Christina Perez","Consultas Programadas":40,"Asistencias":34,"% Asistencias":"85.00%","Buen Prospecto - No Contratado":20,"% Buen Prospecto":"58.82%","Nuevos Casos":14,"% Nuevos Casos":"41.18%","Pago Inicial":"$18,700.00","Ingresos":"$45,700.00"},
        {"Mes":"Febrero","Especialista":"Dalyla Santos","Consultas Programadas":32,"Asistencias":29,"% Asistencias":"90.63%","Buen Prospecto - No Contratado":25,"% Buen Prospecto":"86.21%","Nuevos Casos":7,"% Nuevos Casos":"24.14%","Pago Inicial":"$7,000.00","Ingresos":"$22,500.00"},
        {"Mes":"Febrero","Especialista":"Edward Huggins","Consultas Programadas":0,"Asistencias":0,"% Asistencias":"0.00%","Buen Prospecto - No Contratado":0,"% Buen Prospecto":"0.00%","Nuevos Casos":0,"% Nuevos Casos":"0.00%","Pago Inicial":"$0.00","Ingresos":"$0.00"},
        {"Mes":"Febrero","Especialista":"Gonzalo Cahuata","Consultas Programadas":28,"Asistencias":26,"% Asistencias":"92.86%","Buen Prospecto - No Contratado":23,"% Buen Prospecto":"88.46%","Nuevos Casos":5,"% Nuevos Casos":"19.23%","Pago Inicial":"$7,000.00","Ingresos":"$18,000.00"},
        {"Mes":"Febrero","Especialista":"Mateo Merchancano","Consultas Programadas":0,"Asistencias":0,"% Asistencias":"0.00%","Buen Prospecto - No Contratado":0,"% Buen Prospecto":"0.00%","Nuevos Casos":0,"% Nuevos Casos":"0.00%","Pago Inicial":"$0.00","Ingresos":"$0.00"},
        
        {"Mes":"Febrero","Especialista":"Sebastian Gaitan","Consultas Programadas":30,"Asistencias":25,"% Asistencias":"83.33%","Buen Prospecto - No Contratado":21,"% Buen Prospecto":"84.00%","Nuevos Casos":8,"% Nuevos Casos":"32.00%","Pago Inicial":"$10,270.00","Ingresos":"$32,770.00"},
        {"Mes":"Marzo","Especialista":"Christina Perez","Consultas Programadas":45,"Asistencias":38,"% Asistencias":"84.44%","Buen Prospecto - No Contratado":22,"% Buen Prospecto":"57.89%","Nuevos Casos":16,"% Nuevos Casos":"42.11%","Pago Inicial":"$19,500.00","Ingresos":"$48,000.00"},
        {"Mes":"Marzo","Especialista":"Dalyla Santos","Consultas Programadas":35,"Asistencias":32,"% Asistencias":"91.43%","Buen Prospecto - No Contratado":28,"% Buen Prospecto":"87.50%","Nuevos Casos":8,"% Nuevos Casos":"25.00%","Pago Inicial":"$8,000.00","Ingresos":"$25,500.00"},
        {"Mes":"Marzo","Especialista":"Edward Huggins","Consultas Programadas":0,"Asistencias":0,"% Asistencias":"0.00%","Buen Prospecto - No Contratado":0,"% Buen Prospecto":"0.00%","Nuevos Casos":0,"% Nuevos Casos":"0.00%","Pago Inicial":"$0.00","Ingresos":"$0.00"},
        {"Mes":"Marzo","Especialista":"Gonzalo Cahuata","Consultas Programadas":30,"Asistencias":28,"% Asistencias":"93.33%","Buen Prospecto - No Contratado":25,"% Buen Prospecto":"89.29%","Nuevos Casos":6,"% Nuevos Casos":"21.43%","Pago Inicial":"$8,500.00","Ingresos":"$20,500.00"},
        {"Mes":"Marzo","Especialista":"Mateo Merchancano","Consultas Programadas":0,"Asistencias":0,"% Asistencias":"0.00%","Buen Prospecto - No Contratado":0,"% Buen Prospecto":"0.00%","Nuevos Casos":0,"% Nuevos Casos":"0.00%","Pago Inicial":"$0.00","Ingresos":"$0.00"},
        {"Mes":"Marzo","Especialista":"Pablo Dominguez","Consultas Programadas":28,"Asistencias":25,"% Asistencias":"89.29%","Buen Prospecto - No Contratado":23,"% Buen Prospecto":"92.00%","Nuevos Casos":4,"% Nuevos Casos":"16.00%","Pago Inicial":"$6,000.00","Ingresos":"$6,000.00"},
        {"Mes":"Marzo","Especialista":"Sebastian Gaitan","Consultas Programadas":32,"Asistencias":28,"% Asistencias":"87.50%","Buen Prospecto - No Contratado":24,"% Buen Prospecto":"85.71%","Nuevos Casos":9,"% Nuevos Casos":"32.14%","Pago Inicial":"$11,770.00","Ingresos":"$36,270.00"},
        {"Mes":"Abril","Especialista":"Christina Perez","Consultas Programadas":42,"Asistencias":36,"% Asistencias":"85.71%","Buen Prospecto - No Contratado":21,"% Buen Prospecto":"58.33%","Nuevos Casos":15,"% Nuevos Casos":"41.67%","Pago Inicial":"$18,250.00","Ingresos":"$46,750.00"},
        {"Mes":"Abril","Especialista":"Dalyla Santos","Consultas Programadas":33,"Asistencias":30,"% Asistencias":"90.91%","Buen Prospecto - No Contratado":26,"% Buen Prospecto":"86.67%","Nuevos Casos":7,"% Nuevos Casos":"23.33%","Pago Inicial":"$7,000.00","Ingresos":"$22,500.00"},
        {"Mes":"Abril","Especialista":"Edward Huggins","Consultas Programadas":15,"Asistencias":12,"% Asistencias":"80.00%","Buen Prospecto - No Contratado":8,"% Buen Prospecto":"66.67%","Nuevos Casos":4,"% Nuevos Casos":"33.33%","Pago Inicial":"$6,000.00","Ingresos":"$13,000.00"},
        {"Mes":"Abril","Especialista":"Gonzalo Cahuata","Consultas Programadas":29,"Asistencias":27,"% Asistencias":"93.10%","Buen Prospecto - No Contratado":24,"% Buen Prospecto":"88.89%","Nuevos Casos":5,"% Nuevos Casos":"18.52%","Pago Inicial":"$7,500.00","Ingresos":"$18,500.00"},
        {"Mes":"Abril","Especialista":"Mateo Merchancano","Consultas Programadas":18,"Asistencias":15,"% Asistencias":"83.33%","Buen Prospecto - No Contratado":12,"% Buen Prospecto":"80.00%","Nuevos Casos":3,"% Nuevos Casos":"20.00%","Pago Inicial":"$4,500.00","Ingresos":"$9,500.00"},
        {"Mes":"Abril","Especialista":"Pablo Dominguez","Consultas Programadas":26,"Asistencias":23,"% Asistencias":"88.46%","Buen Prospecto - No Contratado":21,"% Buen Prospecto":"91.30%","Nuevos Casos":3,"% Nuevos Casos":"13.04%","Pago Inicial":"$4,500.00","Ingresos":"$4,500.00"},
        {"Mes":"Abril","Especialista":"Sebastian Gaitan","Consultas Programadas":31,"Asistencias":27,"% Asistencias":"87.10%","Buen Prospecto - No Contratado":23,"% Buen Prospecto":"85.19%","Nuevos Casos":8,"% Nuevos Casos":"29.63%","Pago Inicial":"$10,270.00","Ingresos":"$32,770.00"},
        {"Mes":"Mayo","Especialista":"Christina Perez","Consultas Programadas":38,"Asistencias":33,"% Asistencias":"86.84%","Buen Prospecto - No Contratado":19,"% Buen Prospecto":"57.58%","Nuevos Casos":14,"% Nuevos Casos":"42.42%","Pago Inicial":"$17,000.00","Ingresos":"$44,500.00"},
        {"Mes":"Mayo","Especialista":"Dalyla Santos","Consultas Programadas":31,"Asistencias":28,"% Asistencias":"90.32%","Buen Prospecto - No Contratado":24,"% Buen Prospecto":"85.71%","Nuevos Casos":6,"% Nuevos Casos":"21.43%","Pago Inicial":"$6,000.00","Ingresos":"$21,000.00"},
        {"Mes":"Mayo","Especialista":"Edward Huggins","Consultas Programadas":20,"Asistencias":17,"% Asistencias":"85.00%","Buen Prospecto - No Contratado":12,"% Buen Prospecto":"70.59%","Nuevos Casos":5,"% Nuevos Casos":"29.41%","Pago Inicial":"$7,500.00","Ingresos":"$16,500.00"},
        {"Mes":"Mayo","Especialista":"Gonzalo Cahuata","Consultas Programadas":27,"Asistencias":25,"% Asistencias":"92.59%","Buen Prospecto - No Contratado":22,"% Buen Prospecto":"88.00%","Nuevos Casos":4,"% Nuevos Casos":"16.00%","Pago Inicial":"$6,000.00","Ingresos":"$17,000.00"},
        {"Mes":"Mayo","Especialista":"Mateo Merchancano","Consultas Programadas":22,"Asistencias":19,"% Asistencias":"86.36%","Buen Prospecto - No Contratado":15,"% Buen Prospecto":"78.95%","Nuevos Casos":4,"% Nuevos Casos":"21.05%","Pago Inicial":"$6,000.00","Ingresos":"$12,000.00"},
        {"Mes":"Mayo","Especialista":"Pablo Dominguez","Consultas Programadas":24,"Asistencias":21,"% Asistencias":"87.50%","Buen Prospecto - No Contratado":19,"% Buen Prospecto":"90.48%","Nuevos Casos":2,"% Nuevos Casos":"9.52%","Pago Inicial":"$3,000.00","Ingresos":"$3,000.00"},
        {"Mes":"Mayo","Especialista":"Sebastian Gaitan","Consultas Programadas":29,"Asistencias":25,"% Asistencias":"86.21%","Buen Prospecto - No Contratado":21,"% Buen Prospecto":"84.00%","Nuevos Casos":7,"% Nuevos Casos":"28.00%","Pago Inicial":"$8,770.00","Ingresos":"$29,270.00"},
        {"Mes":"Junio","Especialista":"Christina Perez","Consultas Programadas":35,"Asistencias":31,"% Asistencias":"88.57%","Buen Prospecto - No Contratado":18,"% Buen Prospecto":"58.06%","Nuevos Casos":13,"% Nuevos Casos":"41.94%","Pago Inicial":"$15,750.00","Ingresos":"$42,250.00"},
        {"Mes":"Junio","Especialista":"Dalyla Santos","Consultas Programadas":29,"Asistencias":26,"% Asistencias":"89.66%","Buen Prospecto - No Contratado":22,"% Buen Prospecto":"84.62%","Nuevos Casos":5,"% Nuevos Casos":"19.23%","Pago Inicial":"$5,000.00","Ingresos":"$20,000.00"},
        {"Mes":"Junio","Especialista":"Edward Huggins","Consultas Programadas":25,"Asistencias":22,"% Asistencias":"88.00%","Buen Prospecto - No Contratado":16,"% Buen Prospecto":"72.73%","Nuevos Casos":6,"% Nuevos Casos":"27.27%","Pago Inicial":"$9,000.00","Ingresos":"$19,500.00"},
        {"Mes":"Junio","Especialista":"Gonzalo Cahuata","Consultas Programadas":25,"Asistencias":23,"% Asistencias":"92.00%","Buen Prospecto - No Contratado":20,"% Buen Prospecto":"86.96%","Nuevos Casos":3,"% Nuevos Casos":"13.04%","Pago Inicial":"$4,500.00","Ingresos":"$15,500.00"},
        {"Mes":"Junio","Especialista":"Mateo Merchancano","Consultas Programadas":26,"Asistencias":23,"% Asistencias":"88.46%","Buen Prospecto - No Contratado":18,"% Buen Prospecto":"78.26%","Nuevos Casos":5,"% Nuevos Casos":"21.74%","Pago Inicial":"$7,500.00","Ingresos":"$14,500.00"},
        {"Mes":"Junio","Especialista":"Pablo Dominguez","Consultas Programadas":22,"Asistencias":19,"% Asistencias":"86.36%","Buen Prospecto - No Contratado":17,"% Buen Prospecto":"89.47%","Nuevos Casos":1,"% Nuevos Casos":"5.26%","Pago Inicial":"$1,500.00","Ingresos":"$1,500.00"},
        {"Mes":"Junio","Especialista":"Sebastian Gaitan","Consultas Programadas":27,"Asistencias":23,"% Asistencias":"85.19%","Buen Prospecto - No Contratado":19,"% Buen Prospecto":"82.61%","Nuevos Casos":6,"% Nuevos Casos":"26.09%","Pago Inicial":"$7,770.00","Ingresos":"$26,270.00"},
        {"Mes":"Julio","Especialista":"Christina Perez","Consultas Programadas":32,"Asistencias":29,"% Asistencias":"90.63%","Buen Prospecto - No Contratado":17,"% Buen Prospecto":"58.62%","Nuevos Casos":12,"% Nuevos Casos":"41.38%","Pago Inicial":"$14,500.00","Ingresos":"$40,000.00"},
        {"Mes":"Julio","Especialista":"Dalyla Santos","Consultas Programadas":27,"Asistencias":24,"% Asistencias":"88.89%","Buen Prospecto - No Contratado":20,"% Buen Prospecto":"83.33%","Nuevos Casos":4,"% Nuevos Casos":"16.67%","Pago Inicial":"$4,000.00","Ingresos":"$19,000.00"},
        {"Mes":"Julio","Especialista":"Edward Huggins","Consultas Programadas":30,"Asistencias":27,"% Asistencias":"90.00%","Buen Prospecto - No Contratado":20,"% Buen Prospecto":"74.07%","Nuevos Casos":7,"% Nuevos Casos":"25.93%","Pago Inicial":"$10,500.00","Ingresos":"$22,500.00"},
        {"Mes":"Julio","Especialista":"Gonzalo Cahuata","Consultas Programadas":23,"Asistencias":21,"% Asistencias":"91.30%","Buen Prospecto - No Contratado":18,"% Buen Prospecto":"85.71%","Nuevos Casos":2,"% Nuevos Casos":"9.52%","Pago Inicial":"$3,000.00","Ingresos":"$14,000.00"},
        {"Mes":"Julio","Especialista":"Mateo Merchancano","Consultas Programadas":30,"Asistencias":27,"% Asistencias":"90.00%","Buen Prospecto - No Contratado":21,"% Buen Prospecto":"77.78%","Nuevos Casos":6,"% Nuevos Casos":"22.22%","Pago Inicial":"$9,000.00","Ingresos":"$17,000.00"},
        
        {"Mes":"Julio","Especialista":"Sebastian Gaitan","Consultas Programadas":25,"Asistencias":21,"% Asistencias":"84.00%","Buen Prospecto - No Contratado":17,"% Buen Prospecto":"80.95%","Nuevos Casos":5,"% Nuevos Casos":"23.81%","Pago Inicial":"$6,770.00","Ingresos":"$23,270.00"},
        {"Mes":"Agosto","Especialista":"Christina Perez","Consultas Programadas":30,"Asistencias":27,"% Asistencias":"90.00%","Buen Prospecto - No Contratado":16,"% Buen Prospecto":"59.26%","Nuevos Casos":11,"% Nuevos Casos":"40.74%","Pago Inicial":"$13,250.00","Ingresos":"$37,750.00"},
        {"Mes":"Agosto","Especialista":"Dalyla Santos","Consultas Programadas":25,"Asistencias":22,"% Asistencias":"88.00%","Buen Prospecto - No Contratado":18,"% Buen Prospecto":"81.82%","Nuevos Casos":3,"% Nuevos Casos":"13.64%","Pago Inicial":"$3,000.00","Ingresos":"$18,000.00"},
        {"Mes":"Agosto","Especialista":"Edward Huggins","Consultas Programadas":35,"Asistencias":32,"% Asistencias":"91.43%","Buen Prospecto - No Contratado":24,"% Buen Prospecto":"75.00%","Nuevos Casos":8,"% Nuevos Casos":"25.00%","Pago Inicial":"$12,000.00","Ingresos":"$25,500.00"},
        {"Mes":"Agosto","Especialista":"Gonzalo Cahuata","Consultas Programadas":21,"Asistencias":19,"% Asistencias":"90.48%","Buen Prospecto - No Contratado":16,"% Buen Prospecto":"84.21%","Nuevos Casos":1,"% Nuevos Casos":"5.26%","Pago Inicial":"$1,500.00","Ingresos":"$12,500.00"},
        {"Mes":"Agosto","Especialista":"Mateo Merchancano","Consultas Programadas":34,"Asistencias":31,"% Asistencias":"91.18%","Buen Prospecto - No Contratado":24,"% Buen Prospecto":"77.42%","Nuevos Casos":7,"% Nuevos Casos":"22.58%","Pago Inicial":"$10,500.00","Ingresos":"$19,500.00"},
        {"Mes":"Agosto","Especialista":"Pablo Dominguez","Consultas Programadas":18,"Asistencias":15,"% Asistencias":"83.33%","Buen Prospecto - No Contratado":13,"% Buen Prospecto":"86.67%","Nuevos Casos":0,"% Nuevos Casos":"0.00%","Pago Inicial":"$0.00","Ingresos":"$0.00"}
      ];

      res.json(excelData);
    } catch (error) {
      console.error("Error fetching Excel data:", error);
      res.status(500).json({ error: "Error al obtener datos de Excel" });
    }
  });

  // Specialists route
  app.get("/api/specialists", async (req, res) => {
    try {
      const specialists = await storage.getSpecialists();
      res.json(specialists);
    } catch (error) {
      console.error("Error fetching specialists:", error);
      res.status(500).json({ error: "Error al obtener especialistas" });
    }
  });

  // Add sync routes for real-time CRM integration
  app.use("/api", syncRoutes);

  const httpServer = createServer(app);

  return httpServer;
}