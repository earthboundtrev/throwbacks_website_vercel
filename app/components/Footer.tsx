import React from "react"
import Link from "next/link"
import { FaFacebook, FaGamepad, FaInstagram, FaTiktok } from "react-icons/fa"
import { CLOSURE_HEADLINE } from "@/lib/closure-announcement.js"

export default function Footer() {
  return (
    <footer className="bg-background p-6 border-t">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:justify-between items-center md:items-start">
          <div className="mb-8 md:mb-0">
            <div className="flex flex-col md:flex-row gap-6 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold mb-4">Status</h3>
                <div className="text-sm space-y-2 max-w-sm">
                  <p className="font-semibold text-primary">{CLOSURE_HEADLINE}</p>
                  <p className="text-muted-foreground">
                    Our Culpeper arcade is permanently closed. We will not reopen or relocate.
                  </p>
                </div>
              </div>
            </div>
            <p className="text-sm mt-6 hidden md:block">© 2025 Throwbacks Arcade</p>
          </div>

          <div className="mb-8 md:mb-0">
            <h3 className="text-sm font-semibold mb-4 text-center">Quick Links</h3>
            <div className="flex flex-col items-center space-y-2">
              <Link href="/" className="text-sm hover:text-primary">
                Home
              </Link>
              <Link href="/events" className="text-sm hover:text-primary">
                Announcement
              </Link>
              <Link href="/about" className="text-sm hover:text-primary">
                About
              </Link>
            </div>
          </div>

          <div className="mb-8 md:mb-0">
            <h3 className="text-sm font-semibold mb-4 text-center md:text-left">External Links</h3>
            <div className="flex flex-col items-center md:items-start space-y-2">
              <a
                href="https://www.facebook.com/profile.php?id=61556280427238"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm hover:text-primary flex items-center space-x-2"
              >
                <FaFacebook className="w-5 h-5" />
                <span>Facebook</span>
              </a>
              <a
                href="https://www.instagram.com/throwbacksculpeper/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm hover:text-primary flex items-center space-x-2"
              >
                <FaInstagram className="w-5 h-5" />
                <span>Instagram</span>
              </a>
              <a
                href="https://www.tiktok.com/@throwbacks_arcade"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm hover:text-primary flex items-center space-x-2"
              >
                <FaTiktok className="w-5 h-5" />
                <span>TikTok</span>
              </a>
              <a
                href="http://www.vacoinop.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm hover:text-primary flex items-center space-x-2"
              >
                <FaGamepad className="w-5 h-5" />
                <span>Virginia Coin-Op</span>
              </a>
            </div>
          </div>
        </div>
        <p className="text-sm mt-6 text-center md:hidden">© 2025 Throwbacks Arcade</p>
      </div>
    </footer>
  )
}