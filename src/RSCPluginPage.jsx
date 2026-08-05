import {
    Typography,
    Button,
    Divider
} from "antd";

import { DownloadOutlined } from "@ant-design/icons";
import { useTranslation } from "react-i18next";

import { useRef } from "react";
import { useReactToPrint } from "react-to-print";

const { Title } = Typography;

export default function RSCPluginPage() {
    const { t } = useTranslation();

    const contentRef = useRef();

    const handlePrint = useReactToPrint({
        contentRef,
        documentTitle: t("consent.title"),

        pageStyle: `
@page {
    size: A4 portrait;
    margin: 10mm;
}

@media print {

    html,
        body {
        margin: 0 !important;
        padding: 0.5em !important;
        background: white !important;
    }

.rsc-print {
        width: 100% !important;
        max-width: none !important;
        margin: 0 !important;
        padding: 1 !important;

        font-family: Arial, Helvetica, sans-serif !important;
        font-size: 15pt !important;
        line-height: 1.18 !important;

        color: black !important;
        background: white !important;
    }

.rsc-print .rsc-title {
        font-size: 18pt !important;
        line-height: 1.15 !important;
        margin-top: 0 !important;
        margin-bottom: 10px !important;
        text-align: center !important;
    }

.rsc-print .rsc-paragraph {
        font-size: 15pt !important;
        line-height: 1.18 !important;
        margin-top: 0 !important;
        margin-bottom: 6px !important;
        text-align: justify !important;
    }

.rsc-print strong {
        font-weight: 700 !important;
    }

.rsc-print code {
        font-size: 12pt !important;
    }

    /*
     * Evita que um parágrafo seja quebrado no meio
     * quando houver espaço suficiente.
    
.rsc-print .rsc-paragraph {
        break-inside: auto;
        page-break-inside: auto;
    }
 */
    /*
     * Esconde elementos que não pertencem ao documento.
     */
.rsc-print-hide {
        display: none !important;
    }
}
`
    });

    const paragraphs = t("rsc-plugin", {
        returnObjects: true
    });

    return (
        <div
            style={{
                maxWidth: 900,
                margin: "0 auto",
                padding: 24
            }}
        >

            {/* =================================================
                DOCUMENTO
                ================================================= */}

            <div
                ref={contentRef}
                className="rsc-print"
                style={{
                    maxWidth: 900,
                    margin: "0 auto",
                    padding: "32px 40px",
                    background: "#fff",
                }}
            >

                <Title className="rsc-title">
                    {t("consent.title")}
                </Title>

                {paragraphs.map((p, idx) => (
                    <Typography.Paragraph
                        key={idx}
                        className="rsc-paragraph"
                    >
                        <span
                            dangerouslySetInnerHTML={{
                                __html: p
                            }}
                        />
                    </Typography.Paragraph>
                ))}

            </div>

            {/* =================================================
                CONTROLES DA PÁGINA
                Não fazem parte da impressão.
                ================================================= */}

            <div className="rsc-print-hide">

                <Divider />

                <Button
                    type="primary"
                    size="large"
                    onClick={handlePrint}
                    icon={<DownloadOutlined />}
                >
                    {t("download_rsc")}
                </Button>

            </div>

        </div>
    );
}
