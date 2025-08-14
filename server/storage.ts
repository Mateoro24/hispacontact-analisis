import {
  type User,
  type InsertUser,
  type Specialist,
  type InsertSpecialist,
  type MonthlyMetrics,
  type InsertMonthlyMetrics,
  type Case,
  type InsertCase
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Specialist methods
  getSpecialists(): Promise<Specialist[]>;
  getSpecialist(id: string): Promise<Specialist | undefined>;
  createSpecialist(specialist: InsertSpecialist): Promise<Specialist>;

  // Monthly metrics methods
  getMonthlyMetrics(year?: number, month?: number): Promise<MonthlyMetrics[]>;
  getMetricsBySpecialist(specialistId: string, year?: number): Promise<MonthlyMetrics[]>;
  createMonthlyMetrics(metrics: InsertMonthlyMetrics): Promise<MonthlyMetrics>;

  // Cases methods
  getCases(): Promise<Case[]>;
  getCasesBySpecialist(specialistId: string): Promise<Case[]>;
  createCase(caseData: InsertCase): Promise<Case>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private specialists: Map<string, Specialist>;
  private monthlyMetrics: Map<string, MonthlyMetrics>;
  private cases: Map<string, Case>;

  constructor() {
    this.users = new Map();
    this.specialists = new Map();
    this.monthlyMetrics = new Map();
    this.cases = new Map();

    // Initialize with sample data for Spanish consulting firm
    this.initializeSampleData();
  }

  private async initializeSampleData() {
    // Real specialists from Excel file
    const specialists = [
      { name: "Christina Perez", email: "christina.perez@consultoria.com", department: "Intake", position: "Intake", hireDate: "2023-01-01", isActive: true },
      { name: "Dalyla Santos", email: "dalyla.santos@consultoria.com", department: "Intake", position: "Intake", hireDate: "2023-01-01", isActive: true },
      { name: "Edward Huggins", email: "edward.huggins@consultoria.com", department: "Intake", position: "Intake", hireDate: "2023-04-01", isActive: true },
      { name: "Gonzalo Cahuata", email: "gonzalo.cahuata@consultoria.com", department: "Intake", position: "Intake", hireDate: "2023-01-01", isActive: true },
      { name: "Mateo Merchancano", email: "mateo.merchancano@consultoria.com", department: "Intake", position: "Intake", hireDate: "2023-02-01", isActive: true },
      { name: "Michael Areizaga", email: "michael.areizaga@consultoria.com", department: "Intake", position: "Intake", hireDate: "2023-01-01", isActive: true },
    ];

    // Create specialists first
    const createdSpecialists: { [key: string]: string } = {};
    for (const spec of specialists) {
      const created = await this.createSpecialist(spec);
      createdSpecialists[spec.name] = created.id;
    }

    // Real data from Excel file
    const excelData = [
      {"Mes":"Enero","Especialista":"Christina Perez","Consultas Programadas":48,"Asistencias":40,"% Asistencias":"83.33%","Buen Prospecto - No Contratado":15,"% Buen Prospecto":"37.50%","Nuevos Casos":20,"% Nuevos Casos":"50.00%","Pago Inicial":"$9,755.00","Ingresos":"$30,380.00"},
      {"Mes":"Enero","Especialista":"Dalyla Santos","Consultas Programadas":14,"Asistencias":13,"% Asistencias":"92.86%","Buen Prospecto - No Contratado":11,"% Buen Prospecto":"84.62%","Nuevos Casos":3,"% Nuevos Casos":"23.08%","Pago Inicial":"$3,500.00","Ingresos":"$11,500.00"},
      {"Mes":"Enero","Especialista":"Edward Huggins","Consultas Programadas":0,"Asistencias":0,"% Asistencias":"0.00%","Buen Prospecto - No Contratado":0,"% Buen Prospecto":"0.00%","Nuevos Casos":0,"% Nuevos Casos":"0.00%","Pago Inicial":"$0.00","Ingresos":"$0.00"},
      {"Mes":"Enero","Especialista":"Gonzalo Cahuata","Consultas Programadas":25,"Asistencias":24,"% Asistencias":"96.00%","Buen Prospecto - No Contratado":21,"% Buen Prospecto":"87.50%","Nuevos Casos":4,"% Nuevos Casos":"16.67%","Pago Inicial":"$8,220.00","Ingresos":"$15,220.00"},
      {"Mes":"Enero","Especialista":"Mateo Merchancano","Consultas Programadas":0,"Asistencias":0,"% Asistencias":"0.00%","Buen Prospecto - No Contratado":0,"% Buen Prospecto":"0.00%","Nuevos Casos":0,"% Nuevos Casos":"0.00%","Pago Inicial":"$0.00","Ingresos":"$0.00"},
      {"Mes":"Enero","Especialista":"Michael Areizaga","Consultas Programadas":13,"Asistencias":12,"% Asistencias":"92.31%","Buen Prospecto - No Contratado":7,"% Buen Prospecto":"58.33%","Nuevos Casos":3,"% Nuevos Casos":"25.00%","Pago Inicial":"$2,500.00","Ingresos":"$11,500.00"},
      
      {"Mes":"Febrero","Especialista":"Christina Perez","Consultas Programadas":43,"Asistencias":34,"% Asistencias":"79.07%","Buen Prospecto - No Contratado":23,"% Buen Prospecto":"67.65%","Nuevos Casos":8,"% Nuevos Casos":"23.53%","Pago Inicial":"$4,400.00","Ingresos":"$14,100.00"},
      {"Mes":"Febrero","Especialista":"Dalyla Santos","Consultas Programadas":31,"Asistencias":27,"% Asistencias":"87.10%","Buen Prospecto - No Contratado":23,"% Buen Prospecto":"85.19%","Nuevos Casos":7,"% Nuevos Casos":"25.93%","Pago Inicial":"$17,200.00","Ingresos":"$52,150.00"},
      {"Mes":"Febrero","Especialista":"Edward Huggins","Consultas Programadas":0,"Asistencias":0,"% Asistencias":"0.00%","Buen Prospecto - No Contratado":0,"% Buen Prospecto":"0.00%","Nuevos Casos":0,"% Nuevos Casos":"0.00%","Pago Inicial":"$0.00","Ingresos":"$0.00"},
      {"Mes":"Febrero","Especialista":"Gonzalo Cahuata","Consultas Programadas":31,"Asistencias":29,"% Asistencias":"93.55%","Buen Prospecto - No Contratado":25,"% Buen Prospecto":"86.21%","Nuevos Casos":4,"% Nuevos Casos":"13.79%","Pago Inicial":"$5,000.00","Ingresos":"$27,000.00"},
      {"Mes":"Febrero","Especialista":"Mateo Merchancano","Consultas Programadas":1,"Asistencias":1,"% Asistencias":"100.00%","Buen Prospecto - No Contratado":1,"% Buen Prospecto":"100.00%","Nuevos Casos":0,"% Nuevos Casos":"0.00%","Pago Inicial":"$0.00","Ingresos":"$0.00"},
      {"Mes":"Febrero","Especialista":"Michael Areizaga","Consultas Programadas":12,"Asistencias":12,"% Asistencias":"100.00%","Buen Prospecto - No Contratado":11,"% Buen Prospecto":"91.67%","Nuevos Casos":2,"% Nuevos Casos":"16.67%","Pago Inicial":"$3,000.00","Ingresos":"$13,000.00"},
      {"Mes":"Marzo","Especialista":"Christina Perez","Consultas Programadas":43,"Asistencias":37,"% Asistencias":"86.05%","Buen Prospecto - No Contratado":19,"% Buen Prospecto":"51.35%","Nuevos Casos":13,"% Nuevos Casos":"35.14%","Pago Inicial":"$8,110.00","Ingresos":"$16,680.00"},
      {"Mes":"Marzo","Especialista":"Dalyla Santos","Consultas Programadas":25,"Asistencias":21,"% Asistencias":"84.00%","Buen Prospecto - No Contratado":20,"% Buen Prospecto":"95.24%","Nuevos Casos":5,"% Nuevos Casos":"23.81%","Pago Inicial":"$14,500.00","Ingresos":"$29,500.00"},
      {"Mes":"Marzo","Especialista":"Edward Huggins","Consultas Programadas":0,"Asistencias":0,"% Asistencias":"0.00%","Buen Prospecto - No Contratado":0,"% Buen Prospecto":"0.00%","Nuevos Casos":0,"% Nuevos Casos":"0.00%","Pago Inicial":"$0.00","Ingresos":"$0.00"},
      {"Mes":"Marzo","Especialista":"Gonzalo Cahuata","Consultas Programadas":36,"Asistencias":31,"% Asistencias":"86.11%","Buen Prospecto - No Contratado":24,"% Buen Prospecto":"77.42%","Nuevos Casos":5,"% Nuevos Casos":"16.13%","Pago Inicial":"$10,500.00","Ingresos":"$27,000.00"},
      {"Mes":"Marzo","Especialista":"Mateo Merchancano","Consultas Programadas":0,"Asistencias":0,"% Asistencias":"0.00%","Buen Prospecto - No Contratado":0,"% Buen Prospecto":"0.00%","Nuevos Casos":0,"% Nuevos Casos":"0.00%","Pago Inicial":"$0.00","Ingresos":"$0.00"},
      {"Mes":"Marzo","Especialista":"Michael Areizaga","Consultas Programadas":18,"Asistencias":16,"% Asistencias":"88.89%","Buen Prospecto - No Contratado":14,"% Buen Prospecto":"87.50%","Nuevos Casos":6,"% Nuevos Casos":"37.50%","Pago Inicial":"$9,000.00","Ingresos":"$24,000.00"},
      
      {"Mes":"Abril","Especialista":"Christina Perez","Consultas Programadas":38,"Asistencias":30,"% Asistencias":"78.95%","Buen Prospecto - No Contratado":16,"% Buen Prospecto":"53.33%","Nuevos Casos":13,"% Nuevos Casos":"43.33%","Pago Inicial":"$7,730.00","Ingresos":"$19,900.00"},
      {"Mes":"Abril","Especialista":"Dalyla Santos","Consultas Programadas":44,"Asistencias":33,"% Asistencias":"75.00%","Buen Prospecto - No Contratado":26,"% Buen Prospecto":"78.79%","Nuevos Casos":8,"% Nuevos Casos":"24.24%","Pago Inicial":"$14,400.00","Ingresos":"$50,900.00"},
      {"Mes":"Abril","Especialista":"Edward Huggins","Consultas Programadas":10,"Asistencias":9,"% Asistencias":"90.00%","Buen Prospecto - No Contratado":8,"% Buen Prospecto":"88.89%","Nuevos Casos":4,"% Nuevos Casos":"44.44%","Pago Inicial":"$3,010.00","Ingresos":"$8,700.00"},
      {"Mes":"Abril","Especialista":"Gonzalo Cahuata","Consultas Programadas":38,"Asistencias":32,"% Asistencias":"84.21%","Buen Prospecto - No Contratado":28,"% Buen Prospecto":"87.50%","Nuevos Casos":6,"% Nuevos Casos":"18.75%","Pago Inicial":"$8,500.00","Ingresos":"$20,100.00"},
      {"Mes":"Abril","Especialista":"Mateo Merchancano","Consultas Programadas":0,"Asistencias":0,"% Asistencias":"0.00%","Buen Prospecto - No Contratado":0,"% Buen Prospecto":"0.00%","Nuevos Casos":0,"% Nuevos Casos":"0.00%","Pago Inicial":"$0.00","Ingresos":"$0.00"},
      {"Mes":"Abril","Especialista":"Michael Areizaga","Consultas Programadas":17,"Asistencias":17,"% Asistencias":"100.00%","Buen Prospecto - No Contratado":12,"% Buen Prospecto":"70.59%","Nuevos Casos":4,"% Nuevos Casos":"23.53%","Pago Inicial":"$8,200.00","Ingresos":"$11,200.00"},
      
      {"Mes":"Mayo","Especialista":"Christina Perez","Consultas Programadas":48,"Asistencias":42,"% Asistencias":"87.50%","Buen Prospecto - No Contratado":20,"% Buen Prospecto":"47.62%","Nuevos Casos":22,"% Nuevos Casos":"52.38%","Pago Inicial":"$15,152.50","Ingresos":"$37,050.00"},
      {"Mes":"Mayo","Especialista":"Dalyla Santos","Consultas Programadas":26,"Asistencias":22,"% Asistencias":"84.62%","Buen Prospecto - No Contratado":21,"% Buen Prospecto":"95.45%","Nuevos Casos":1,"% Nuevos Casos":"4.55%","Pago Inicial":"$2,000.00","Ingresos":"$10,000.00"},
      {"Mes":"Mayo","Especialista":"Edward Huggins","Consultas Programadas":4,"Asistencias":4,"% Asistencias":"100.00%","Buen Prospecto - No Contratado":2,"% Buen Prospecto":"50.00%","Nuevos Casos":0,"% Nuevos Casos":"0.00%","Pago Inicial":"$0.00","Ingresos":"$0.00"},
      {"Mes":"Mayo","Especialista":"Gonzalo Cahuata","Consultas Programadas":11,"Asistencias":8,"% Asistencias":"72.73%","Buen Prospecto - No Contratado":4,"% Buen Prospecto":"50.00%","Nuevos Casos":2,"% Nuevos Casos":"25.00%","Pago Inicial":"$4,500.00","Ingresos":"$6,500.00"},
      {"Mes":"Mayo","Especialista":"Mateo Merchancano","Consultas Programadas":1,"Asistencias":1,"% Asistencias":"100.00%","Buen Prospecto - No Contratado":0,"% Buen Prospecto":"0.00%","Nuevos Casos":1,"% Nuevos Casos":"100.00%","Pago Inicial":"$1,500.00","Ingresos":"$4,000.00"},
      {"Mes":"Mayo","Especialista":"Michael Areizaga","Consultas Programadas":14,"Asistencias":12,"% Asistencias":"85.71%","Buen Prospecto - No Contratado":9,"% Buen Prospecto":"75.00%","Nuevos Casos":4,"% Nuevos Casos":"33.33%","Pago Inicial":"$6,500.00","Ingresos":"$18,500.00"},
      
      {"Mes":"Junio","Especialista":"Christina Perez","Consultas Programadas":40,"Asistencias":36,"% Asistencias":"90.00%","Buen Prospecto - No Contratado":24,"% Buen Prospecto":"66.67%","Nuevos Casos":14,"% Nuevos Casos":"38.89%","Pago Inicial":"$6,375.00","Ingresos":"$22,800.00"},
      {"Mes":"Junio","Especialista":"Dalyla Santos","Consultas Programadas":15,"Asistencias":15,"% Asistencias":"100.00%","Buen Prospecto - No Contratado":14,"% Buen Prospecto":"93.33%","Nuevos Casos":3,"% Nuevos Casos":"20.00%","Pago Inicial":"$4,800.00","Ingresos":"$19,000.00"},
      {"Mes":"Junio","Especialista":"Edward Huggins","Consultas Programadas":0,"Asistencias":0,"% Asistencias":"0.00%","Buen Prospecto - No Contratado":0,"% Buen Prospecto":"0.00%","Nuevos Casos":0,"% Nuevos Casos":"0.00%","Pago Inicial":"$0.00","Ingresos":"$0.00"},
      {"Mes":"Junio","Especialista":"Gonzalo Cahuata","Consultas Programadas":33,"Asistencias":29,"% Asistencias":"87.88%","Buen Prospecto - No Contratado":24,"% Buen Prospecto":"82.76%","Nuevos Casos":7,"% Nuevos Casos":"24.14%","Pago Inicial":"$12,000.00","Ingresos":"$41,000.00"},
      {"Mes":"Junio","Especialista":"Mateo Merchancano","Consultas Programadas":27,"Asistencias":25,"% Asistencias":"92.59%","Buen Prospecto - No Contratado":21,"% Buen Prospecto":"84.00%","Nuevos Casos":5,"% Nuevos Casos":"20.00%","Pago Inicial":"$8,400.00","Ingresos":"$22,900.00"},
      {"Mes":"Junio","Especialista":"Michael Areizaga","Consultas Programadas":10,"Asistencias":10,"% Asistencias":"100.00%","Buen Prospecto - No Contratado":8,"% Buen Prospecto":"80.00%","Nuevos Casos":1,"% Nuevos Casos":"10.00%","Pago Inicial":"$2,000.00","Ingresos":"$2,000.00"},
      
      {"Mes":"Julio","Especialista":"Christina Perez","Consultas Programadas":38,"Asistencias":31,"% Asistencias":"81.58%","Buen Prospecto - No Contratado":11,"% Buen Prospecto":"35.48%","Nuevos Casos":22,"% Nuevos Casos":"70.97%","Pago Inicial":"$12,575.00","Ingresos":"$35,950.00"},
      {"Mes":"Julio","Especialista":"Dalyla Santos","Consultas Programadas":4,"Asistencias":4,"% Asistencias":"100.00%","Buen Prospecto - No Contratado":4,"% Buen Prospecto":"100.00%","Nuevos Casos":1,"% Nuevos Casos":"25.00%","Pago Inicial":"$1,500.00","Ingresos":"$5,500.00"},
      {"Mes":"Julio","Especialista":"Edward Huggins","Consultas Programadas":2,"Asistencias":2,"% Asistencias":"100.00%","Buen Prospecto - No Contratado":2,"% Buen Prospecto":"100.00%","Nuevos Casos":0,"% Nuevos Casos":"0.00%","Pago Inicial":"$0.00","Ingresos":"$0.00"},
      {"Mes":"Julio","Especialista":"Gonzalo Cahuata","Consultas Programadas":22,"Asistencias":20,"% Asistencias":"90.91%","Buen Prospecto - No Contratado":17,"% Buen Prospecto":"85.00%","Nuevos Casos":5,"% Nuevos Casos":"25.00%","Pago Inicial":"$7,000.00","Ingresos":"$29,000.00"},
      {"Mes":"Julio","Especialista":"Mateo Merchancano","Consultas Programadas":12,"Asistencias":11,"% Asistencias":"91.67%","Buen Prospecto - No Contratado":8,"% Buen Prospecto":"72.73%","Nuevos Casos":6,"% Nuevos Casos":"54.55%","Pago Inicial":"$9,800.00","Ingresos":"$28,200.00"},
      {"Mes":"Julio","Especialista":"Michael Areizaga","Consultas Programadas":23,"Asistencias":20,"% Asistencias":"86.96%","Buen Prospecto - No Contratado":13,"% Buen Prospecto":"65.00%","Nuevos Casos":2,"% Nuevos Casos":"10.00%","Pago Inicial":"$2,850.00","Ingresos":"$8,000.00"},
      
      {"Mes":"Agosto","Especialista":"Christina Perez","Consultas Programadas":29,"Asistencias":23,"% Asistencias":"79.31%","Buen Prospecto - No Contratado":13,"% Buen Prospecto":"56.52%","Nuevos Casos":11,"% Nuevos Casos":"47.83%","Pago Inicial":"$9,000.00","Ingresos":"$21,600.00"},
      {"Mes":"Agosto","Especialista":"Dalyla Santos","Consultas Programadas":24,"Asistencias":13,"% Asistencias":"54.17%","Buen Prospecto - No Contratado":12,"% Buen Prospecto":"92.31%","Nuevos Casos":4,"% Nuevos Casos":"30.77%","Pago Inicial":"$7,500.00","Ingresos":"$12,500.00"},
      {"Mes":"Agosto","Especialista":"Edward Huggins","Consultas Programadas":2,"Asistencias":2,"% Asistencias":"100.00%","Buen Prospecto - No Contratado":2,"% Buen Prospecto":"100.00%","Nuevos Casos":0,"% Nuevos Casos":"0.00%","Pago Inicial":"$0.00","Ingresos":"$0.00"},
      {"Mes":"Agosto","Especialista":"Gonzalo Cahuata","Consultas Programadas":17,"Asistencias":13,"% Asistencias":"76.47%","Buen Prospecto - No Contratado":12,"% Buen Prospecto":"92.31%","Nuevos Casos":4,"% Nuevos Casos":"30.77%","Pago Inicial":"$6,500.00","Ingresos":"$15,250.00"},
      {"Mes":"Agosto","Especialista":"Mateo Merchancano","Consultas Programadas":8,"Asistencias":6,"% Asistencias":"75.00%","Buen Prospecto - No Contratado":5,"% Buen Prospecto":"83.33%","Nuevos Casos":2,"% Nuevos Casos":"33.33%","Pago Inicial":"$3,500.00","Ingresos":"$8,500.00"},
      {"Mes":"Agosto","Especialista":"Michael Areizaga","Consultas Programadas":0,"Asistencias":0,"% Asistencias":"0.00%","Buen Prospecto - No Contratado":1,"% Buen Prospecto":"100.00%","Nuevos Casos":0,"% Nuevos Casos":"0.00%","Pago Inicial":"$2,000.00","Ingresos":"$4,000.00"},
      
    ];

    // Parse the data and create monthly metrics
    const monthMap: { [key: string]: number } = {
      "Enero": 1, "Febrero": 2, "Marzo": 3, "Abril": 4,
      "Mayo": 5, "Junio": 6, "Julio": 7, "Agosto": 8
    };

    for (const row of excelData) {
      const specialistId = createdSpecialists[row.Especialista];
      if (specialistId) {
        // Parse percentages and currency values
        const parsePercentage = (str: string) => parseFloat(str.replace('%', ''));
        const parseCurrency = (str: string) => parseFloat(str.replace(/[$,]/g, ''));

        const metrics = {
          specialistId,
          year: 2025,
          month: monthMap[row.Mes],
          revenue: parseCurrency(row.Ingresos).toFixed(2),
          newCases: row["Nuevos Casos"],
          scheduledConsultations: row["Consultas Programadas"],
          completedConsultations: row.Asistencias,
          attendanceRate: parsePercentage(row["% Asistencias"]).toFixed(2),
          prospectQualityRate: parsePercentage(row["% Buen Prospecto"]).toFixed(2),
          clientSatisfactionScore: null
        };
        await this.createMonthlyMetrics(metrics);
      }
    }
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Specialist methods
  async getSpecialists(): Promise<Specialist[]> {
    return Array.from(this.specialists.values());
  }

  async getSpecialist(id: string): Promise<Specialist | undefined> {
    return this.specialists.get(id);
  }

  async createSpecialist(insertSpecialist: InsertSpecialist): Promise<Specialist> {
    const id = randomUUID();
    const specialist: Specialist = { ...insertSpecialist, id, isActive: insertSpecialist.isActive ?? true };
    this.specialists.set(id, specialist);
    return specialist;
  }

  // Monthly metrics methods
  async getMonthlyMetrics(year?: number, month?: number): Promise<MonthlyMetrics[]> {
    const metrics = Array.from(this.monthlyMetrics.values());
    return metrics.filter(m =>
      (!year || m.year === year) &&
      (!month || m.month === month)
    );
  }

  async getMetricsBySpecialist(specialistId: string, year?: number): Promise<MonthlyMetrics[]> {
    const metrics = Array.from(this.monthlyMetrics.values());
    return metrics.filter(m =>
      m.specialistId === specialistId &&
      (!year || m.year === year)
    ).sort((a, b) => a.month - b.month);
  }

  async createMonthlyMetrics(insertMetrics: InsertMonthlyMetrics): Promise<MonthlyMetrics> {
    const id = randomUUID();
    const metrics: MonthlyMetrics = {
      ...insertMetrics,
      id,
      newCases: insertMetrics.newCases ?? 0,
      scheduledConsultations: insertMetrics.scheduledConsultations ?? 0,
      completedConsultations: insertMetrics.completedConsultations ?? 0,
      attendanceRate: insertMetrics.attendanceRate ?? '0',
      prospectQualityRate: insertMetrics.prospectQualityRate ?? '0',
      clientSatisfactionScore: insertMetrics.clientSatisfactionScore ?? null
    };
    this.monthlyMetrics.set(id, metrics);
    return metrics;
  }

  // Cases methods
  async getCases(): Promise<Case[]> {
    return Array.from(this.cases.values());
  }

  async getCasesBySpecialist(specialistId: string): Promise<Case[]> {
    return Array.from(this.cases.values()).filter(c => c.specialistId === specialistId);
  }

  async createCase(insertCase: InsertCase): Promise<Case> {
    const id = randomUUID();
    const caseData: Case = {
      ...insertCase,
      id,
      estimatedValue: insertCase.estimatedValue ?? null,
      actualValue: insertCase.actualValue ?? null
    };
    this.cases.set(id, caseData);
    return caseData;
  }
}

export const storage = new MemStorage();