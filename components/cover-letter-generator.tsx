"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Check, Copy, Mail } from "lucide-react";

export default function CoverLetterGenerator() {
  const [companyName, setCompanyName] = useState("");
  const [position, setPosition] = useState("");
  const [copied, setCopied] = useState(false);

  const generateEmailContent = () => {
    const company = companyName || "[Nama Perusahaan]";
    const pos = position || "[Posisi yang Dilamar]";

    return `Subjek: Lamaran untuk Posisi ${pos}

Yth. HRD ${company},

Perkenalkan, saya Kevin A. Marpaung, lulusan Teknik Informatika dari Universitas Samudra. Melalui email ini, saya bermaksud melamar posisi ${pos} di ${company}.

Saya memiliki pengalaman di bidang IT Support serta keterampilan dalam pengembangan web (seperti React.js dan MySQL). Saya yakin kualifikasi dan pengalaman yang saya miliki dapat berkontribusi dengan baik untuk tim IT di perusahaan Bapak/Ibu.

Sebagai bahan pertimbangan, saya telah melampirkan Curriculum Vitae (CV) pada email ini.

Terima kasih banyak atas waktu dan perhatiannya. Saya menantikan kabar baik dari Bapak/Ibu.

Hormat saya,

Kevin A. Marpaung +62 83165307131
Batam, Kepulauan Riau

Kepada yang Terhormat,`;
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generateEmailContent());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const subject = encodeURIComponent(
    `Lamaran untuk Posisi ${position || "[Posisi]"} di ${companyName || "[Perusahaan]"}`,
  );
  const body = encodeURIComponent(generateEmailContent());
  const mailtoLink = `mailto:?subject=${subject}&body=${body}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Email Cover Letter Generator
          </h1>
          <p className="text-gray-600 text-base sm:text-lg">
            Buat email lamaran profesional dalam hitungan detik
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Left Panel - Input */}
          <Card className="p-6 sm:p-8 bg-white shadow-lg border-0">
            <div className="space-y-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-6">
                  Informasi Lamaran
                </h2>
              </div>

              {/* Company Name Input */}
              <div className="space-y-2">
                <Label
                  htmlFor="company"
                  className="text-base font-medium text-gray-700"
                >
                  Nama Perusahaan <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="company"
                  placeholder="Contoh: PT. Maju Jaya Indonesia"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="text-base"
                />
              </div>

              {/* Position Input */}
              <div className="space-y-2">
                <Label
                  htmlFor="position"
                  className="text-base font-medium text-gray-700"
                >
                  Posisi yang Dilamar <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="position"
                  placeholder="Contoh: Senior Full Stack Developer"
                  value={position}
                  onChange={(e) => setPosition(e.target.value)}
                  className="text-base"
                />
              </div>

              {/* Info Box */}
              <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-900">
                  💡 <span className="font-medium">Tips:</span> Masukkan nama
                  perusahaan dan posisi yang Anda lamar untuk menghasilkan email
                  profesional yang siap dikirim.
                </p>
              </div>
            </div>
          </Card>

          {/* Right Panel - Preview */}
          <Card className="p-6 sm:p-8 bg-gradient-to-br from-gray-50 to-gray-100 shadow-lg border-0 flex flex-col">
            <div className="space-y-4 flex-1">
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">
                Preview Email
              </h2>

              {/* Email Preview Content */}
              <div className="bg-white rounded-lg p-4 sm:p-6 border border-gray-200 flex-1 overflow-auto max-h-96">
                <div className="whitespace-pre-wrap text-sm sm:text-base text-gray-800 font-sans leading-relaxed">
                  {generateEmailContent()}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
              <Button
                onClick={handleCopy}
                variant="outline"
                className="w-full text-base font-medium border-2 border-gray-300 hover:border-blue-500 hover:bg-blue-50"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    Disalin!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-2" />
                    Salin ke Clipboard
                  </>
                )}
              </Button>

              <a href={mailtoLink} className="w-full">
                <Button className="w-full text-base font-medium bg-indigo-600 hover:bg-indigo-700">
                  <Mail className="w-4 h-4 mr-2" />
                  Kirim via Email
                </Button>
              </a>
            </div>
          </Card>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-8 sm:mt-12 text-gray-600 text-sm">
          <p>
            Email akan dibuka di aplikasi email bawaan Anda. Sesuaikan teks
            sesuai kebutuhan sebelum mengirim.
          </p>
        </div>
      </div>
    </div>
  );
}
